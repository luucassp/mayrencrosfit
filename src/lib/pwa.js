// Faz o app instalado pegar sozinho a versão nova, sem precisar abrir o Chrome
// e forçar recarregamento.
//
// O que já funcionava: o service worker é gerado com skipWaiting + clientsClaim,
// então assim que uma versão nova é *encontrada* ela assume na hora.
//
// O que faltava, e é o que este arquivo resolve:
//
//   1. Ninguém ia procurar. O navegador só checa se há sw.js novo quando a
//      página navega de verdade ou a cada ~24h. Num app instalado que fica
//      suspenso em segundo plano e volta, essa navegação nunca acontece — dá
//      pra passar dias com a versão velha.
//   2. Mesmo com o service worker novo no comando, o HTML e o JS que já estão
//      na memória da aba continuam sendo os antigos. Sem recarregar, a tela
//      não muda.
//
// Então aqui a gente procura (ao abrir, ao voltar pro primeiro plano, de tempos
// em tempos e ao reconectar) e recarrega quando o controle muda.

const INTERVALO_MS = 15 * 60 * 1000;

export function registrarAtualizacaoAutomatica() {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;

  // Na primeiríssima visita não existe controlador ainda. O clientsClaim do
  // service worker novo dispara um controllerchange que NÃO é atualização de
  // versão — recarregar aí seria um refresh à toa logo na abertura.
  const jaTinhaControlador = !!navigator.serviceWorker.controller;
  let recarregando = false;

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!jaTinhaControlador || recarregando) return;
    recarregando = true;
    window.location.reload();
  });

  window.addEventListener("load", async () => {
    let registro;
    try {
      registro = await navigator.serviceWorker.register("/sw.js", { scope: "/" });
    } catch {
      return; // sem HTTPS, modo privado ou SW bloqueado — o app segue funcionando
    }

    const procurar = () => {
      if (navigator.onLine) registro.update().catch(() => {});
    };

    procurar();
    setInterval(procurar, INTERVALO_MS);
    window.addEventListener("online", procurar);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") procurar();
    });
  });
}

// Primitivos do painel em grade (bento), adaptados do Web3Bento (@romanvasnev,
// 21st.dev) para o tema do app.
//
// A diferença em relação ao original é que estes usam as cores semânticas
// declaradas no @theme do styles.css (bg-card, border-border, ring-ring...),
// então herdam a identidade do Mayrencrosfit sem cor escrita na mão.

import * as React from "react";

export const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function useReducedMotion() {
  const [reduzido, setReduzido] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sincronizar = () => setReduzido(mq.matches);
    sincronizar();
    mq.addEventListener("change", sincronizar);
    return () => mq.removeEventListener("change", sincronizar);
  }, []);
  return reduzido;
}

// Vira true no primeiro frame depois da montagem, pra disparar as transições
// de entrada (barras crescendo, segmentos se abrindo).
export function useMounted() {
  const [montado, setMontado] = React.useState(false);
  React.useEffect(() => {
    const id = requestAnimationFrame(() => setMontado(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return montado;
}

export function useCountUp(alvo: number, ativo: boolean, duracao = 1100) {
  const [valor, setValor] = React.useState(ativo ? 0 : alvo);
  React.useEffect(() => {
    if (!ativo) {
      setValor(alvo);
      return;
    }
    let raf = 0;
    const inicio = performance.now();
    const passo = (agora: number) => {
      const p = Math.min(1, (agora - inicio) / duracao);
      setValor(alvo * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(raf);
  }, [alvo, ativo, duracao]);
  return valor;
}

export function Tile({
  title,
  action,
  className,
  children,
}: {
  title?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={cx("relative flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-border bg-card p-5 text-card-foreground", className)}>
      {(title || action) && (
        <header className="mb-4 flex items-center justify-between gap-3">
          {title && <h3 className="text-[11px] font-mono uppercase tracking-[1.5px] text-muted-foreground">{title}</h3>}
          {action}
        </header>
      )}
      {children}
    </section>
  );
}

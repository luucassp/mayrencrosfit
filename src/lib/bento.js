// Dados dos cards do painel (estilo bento): adesão dos últimos 30 dias e
// distribuição do trabalho por tipo de estímulo.
//
// Tudo aqui sai do que o app já guarda — histórico no localStorage e o próprio
// ciclo. Nada é estimado: uma barra cheia significa uma sessão realmente
// marcada como concluída.

import { CICLO_INFO } from "../data/ciclo.js";
import { isoLocal, diaPorData, todosDias } from "./ciclo.js";

// Datas em que houve treino. Dias do ciclo entram pelo `diaId` (que é a data);
// WODs avulsos da Biblioteca têm `diaId` tipo "wod:game-over", então entram
// pela data em que foram marcados.
export function diasTreinados(historico) {
  const dias = new Set();
  for (const h of historico ?? []) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(h.diaId ?? "")) dias.add(h.diaId);
    else if (h.data) dias.add(isoLocal(new Date(h.data)));
  }
  return dias;
}

function isoDesloc(agora, dias) {
  const d = new Date(agora);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + dias);
  return isoLocal(d);
}

// 30 slots, do mais antigo ao mais recente (hoje por último), cada um com o
// mesmo vocabulário de status já usado em semanaDoCiclo.
export function adesao30Dias(historico, agora = new Date()) {
  const feitos = diasTreinados(historico);
  const hoje = isoLocal(agora);

  return Array.from({ length: 30 }, (_, i) => {
    const date = isoDesloc(agora, i - 29);
    const dia = diaPorData(date);

    // "hoje" precisa existir à parte: um dia programado que ainda não foi
    // marcado só vira "perdido" depois que o dia acaba, nunca durante.
    let status;
    if (feitos.has(date)) status = "feito";
    else if (!dia) status = "descanso";
    else if (date === hoje) status = "hoje";
    else if (date > hoje) status = "proximo";
    else status = "perdido";

    return { date, dia, status };
  });
}

// Treinos nos últimos 30 dias contra os 30 anteriores, pra dar sentido ao número.
export function resumo30Dias(historico, agora = new Date()) {
  const hoje = isoLocal(agora);
  const inicioAtual = isoDesloc(agora, -29);
  const inicioAnterior = isoDesloc(agora, -59);

  let atual = 0;
  let anterior = 0;
  for (const date of diasTreinados(historico)) {
    if (date >= inicioAtual && date <= hoje) atual += 1;
    else if (date >= inicioAnterior && date < inicioAtual) anterior += 1;
  }

  return { atual, anterior, delta: atual - anterior };
}

// Baldes de estímulo. As cores vêm da legenda do ciclo (LPO / Ginástica /
// Endurance), com o laranja do app para força.
const CORES = Object.fromEntries(CICLO_INFO.tags.map((t) => [t.id, t.cor]));

export const BALDES = [
  { id: "lpo", label: "LPO", cor: CORES.lpo ?? "#4d9fff", prefixos: ["LPO", "Potência"] },
  { id: "forca", label: "Força", cor: "#ff8c1a", prefixos: ["Força", "Acessório"] },
  { id: "gin", label: "Ginástica", cor: CORES.gin ?? "#ff5d7a", prefixos: ["Skill", "Ginástica"] },
  { id: "metcon", label: "Metcon", cor: CORES.end ?? "#3ecf8e", prefixos: ["WOD", "Benchmark", "Teste"] },
];

// Conta os blocos de trabalho principal dos dias concluídos. Mobilidade,
// aquecimento e desaquecimento ficam de fora: são preparo, não estímulo.
export function focoDosBlocos(historico) {
  const feitos = diasTreinados(historico);
  const contagem = Object.fromEntries(BALDES.map((b) => [b.id, 0]));

  for (const dia of todosDias()) {
    if (!feitos.has(dia.date)) continue;
    for (const blk of dia.blocks) {
      if (!blk.titulo) continue;
      const balde = BALDES.find((b) => b.prefixos.some((p) => blk.titulo.startsWith(p)));
      if (balde) contagem[balde.id] += 1;
    }
  }

  return BALDES.map((b) => ({ id: b.id, label: b.label, cor: b.cor, valor: contagem[b.id] })).filter((b) => b.valor > 0);
}

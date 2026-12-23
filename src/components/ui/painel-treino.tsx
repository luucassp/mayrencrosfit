// Os dois cards do painel adaptados do Web3Bento para dados de treino.
//
//   HeroTreino  ← HeroTile      (barras de PnL diário → adesão dos 30 dias)
//   FocoTreino  ← AllocationTile (alocação de tokens → tipo de estímulo)
//
// Nada aqui é estimado: uma barra cheia é uma sessão marcada como concluída, e
// os segmentos contam blocos reais dos dias feitos.

import * as React from "react";
import { adesao30Dias, resumo30Dias, focoDosBlocos } from "../../lib/bento.js";
import { ACCENT } from "../../lib/theme.js";
import { Tile, EASE, useCountUp, useMounted, useReducedMotion } from "./bento.tsx";

type Historico = { id: string; data: string; diaId: string; diaLabel: string; foco: string };

const PERDIDO = "#ff5d7a";

function saudacao() {
  const h = new Date().getHours();
  if (h < 12) return "Bom dia";
  if (h < 18) return "Boa tarde";
  return "Boa noite";
}

function rotuloData(iso: string) {
  const [, mes, dia] = iso.split("-");
  return `${dia}/${mes}`;
}

/* ------------------------------------------------------------------ */
/*  Hero: saudação, treinos em 30 dias, faixa de adesão                */
/* ------------------------------------------------------------------ */

export function HeroTreino({ nome, historico, onAbrirDia }: { nome: string; historico: Historico[]; onAbrirDia?: (iso: string) => void }) {
  const reduzido = useReducedMotion();
  const montado = useMounted();
  const [hover, setHover] = React.useState<number | null>(null);

  const strip = React.useMemo(() => adesao30Dias(historico), [historico]);
  const { atual, delta } = React.useMemo(() => resumo30Dias(historico), [historico]);
  const contador = useCountUp(atual, !reduzido);

  // Alturas escalonadas o bastante pra ler a diferença de relance, e descanso
  // num traço baixo que funciona como linha de base em vez de barra.
  const ALTURA = { feito: 100, hoje: 70, perdido: 40, proximo: 24, descanso: 14 } as const;
  const COR = {
    feito: ACCENT,
    hoje: ACCENT,
    perdido: PERDIDO,
    proximo: "var(--color-muted-foreground)",
    descanso: "var(--color-muted-foreground)",
  } as const;
  const OPACIDADE = { feito: 1, hoje: 0.5, perdido: 0.85, proximo: 0.35, descanso: 0.18 } as const;

  const ativo = hover !== null ? strip[hover] : null;

  return (
    <Tile className="sm:col-span-2">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="min-w-0">
          <p className="text-[26px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[32px]">
            {saudacao()}, <span style={{ color: ACCENT }}>{nome}</span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">Seu mês de treino em um olhar.</p>
        </div>
        <div className="text-right">
          <p className="text-[11px] font-mono uppercase tracking-[1.5px] text-muted-foreground">Últimos 30 dias</p>
          <p className="font-display text-[40px] font-bold leading-none tabular-nums sm:text-[46px]">{Math.round(contador)}</p>
          <p className="mt-1.5 font-mono text-[12px] tabular-nums">
            {delta === 0 ? (
              <span className="text-muted-foreground">mesmo ritmo</span>
            ) : (
              <span style={{ color: delta > 0 ? ACCENT : PERDIDO }}>
                {delta > 0 ? "+" : "−"}
                {Math.abs(delta)} {Math.abs(delta) === 1 ? "treino" : "treinos"}
              </span>
            )}
            <span className="text-muted-foreground"> · vs 30 dias antes</span>
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-1 flex-col">
        <div className="flex flex-1 items-end gap-[3px]" style={{ minHeight: 64 }} onPointerLeave={() => setHover(null)}>
          {strip.map((slot, i) => {
            const clicavel = !!slot.dia && !!onAbrirDia;
            return (
              <button
                key={slot.date}
                type="button"
                onPointerEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                onClick={clicavel ? () => onAbrirDia!(slot.date) : undefined}
                disabled={!clicavel}
                aria-label={`${rotuloData(slot.date)}: ${slot.status}${slot.dia ? ` — ${slot.dia.title}` : ""}`}
                className="relative min-w-0 flex-1 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                style={{
                  height: montado ? `${ALTURA[slot.status as keyof typeof ALTURA]}%` : "6%",
                  background: COR[slot.status as keyof typeof COR],
                  opacity: hover === null ? OPACIDADE[slot.status as keyof typeof OPACIDADE] : hover === i ? 1 : 0.25,
                  transition: reduzido ? "opacity 200ms ease" : `height 800ms ${EASE} ${i * 16}ms, opacity 200ms ease`,
                  cursor: clicavel ? "pointer" : "default",
                }}
              />
            );
          })}
        </div>
        <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
          <span>{rotuloData(strip[0].date)}</span>
          <span className="truncate text-foreground" aria-live="polite">
            {ativo ? `${rotuloData(ativo.date)} · ${ativo.dia?.title ?? "descanso"}` : "Adesão diária"}
          </span>
          <span>hoje</span>
        </div>
      </div>
    </Tile>
  );
}

/* ------------------------------------------------------------------ */
/*  Foco: barra segmentada por tipo de estímulo                        */
/* ------------------------------------------------------------------ */

export function FocoTreino({ historico }: { historico: Historico[] }) {
  const montado = useMounted();
  const [hover, setHover] = React.useState<number | null>(null);
  const baldes = React.useMemo(() => focoDosBlocos(historico), [historico]);
  const total = baldes.reduce((s, b) => s + b.valor, 0);

  if (!total) {
    return (
      <Tile title="Foco do trabalho">
        <p className="font-display text-[32px] font-bold leading-none tabular-nums text-muted-foreground">—</p>
        <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
          Conclua um treino e aqui aparece quanto do seu trabalho foi LPO, força, ginástica e metcon.
        </p>
      </Tile>
    );
  }

  return (
    <Tile title="Foco do trabalho">
      <p className="font-display text-[32px] font-bold leading-none tabular-nums">
        {total} <span className="text-[15px] font-sans font-medium text-muted-foreground">blocos</span>
      </p>

      <div className="mt-4 flex h-9 gap-1" onPointerLeave={() => setHover(null)}>
        {baldes.map((b, i) => (
          <span
            key={b.id}
            onPointerEnter={() => setHover(i)}
            className="rounded-[8px]"
            style={{
              flexBasis: montado ? `${(b.valor / total) * 100}%` : `${100 / baldes.length}%`,
              background: b.cor,
              opacity: hover === null || hover === i ? 1 : 0.3,
              transition: `flex-basis 900ms ${EASE} ${150 + i * 60}ms, opacity 200ms ease`,
            }}
            aria-hidden
          />
        ))}
      </div>

      {/* Uma coluna: ao lado do Hero o card fica com ~1/3 da largura, e duas
          colunas cortariam rótulos como "Ginástica". */}
      <ul className="mt-4 grid grid-cols-1 gap-y-2">
        {baldes.map((b, i) => (
          <li
            key={b.id}
            className="flex items-center justify-between gap-2 text-[12px]"
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(null)}
          >
            <span className="flex min-w-0 items-center gap-2">
              <span className="size-2 shrink-0 rounded-full" style={{ background: b.cor }} aria-hidden />
              <span className="truncate">{b.label}</span>
            </span>
            <span className="font-mono tabular-nums text-muted-foreground">{Math.round((b.valor / total) * 100)}%</span>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
        Blocos de trabalho principal dos treinos concluídos. Mobilidade e aquecimento ficam de fora.
      </p>
    </Tile>
  );
}

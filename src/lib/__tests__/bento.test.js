import { describe, it, expect } from "vitest";
import { diasTreinados, adesao30Dias, resumo30Dias, focoDosBlocos } from "../bento.js";

// Quarta 23/12/2026 — dentro da semana de retomada, que treina os 7 dias.
const QUARTA = new Date(2026, 11, 23, 12, 0);

describe("diasTreinados", () => {
  it("usa o diaId quando ele é uma data do ciclo", () => {
    expect([...diasTreinados([{ diaId: "2026-12-21", data: "2026-12-22T10:00:00Z" }])]).toEqual(["2026-12-21"]);
  });

  it("usa a data de registro para WODs avulsos da Biblioteca", () => {
    const dias = diasTreinados([{ diaId: "wod:game-over", data: new Date(2026, 11, 20, 9).toISOString() }]);
    expect([...dias]).toEqual(["2026-12-20"]);
  });

  it("não repete o mesmo dia", () => {
    const dias = diasTreinados([{ diaId: "2026-12-21" }, { diaId: "2026-12-21" }]);
    expect(dias.size).toBe(1);
  });

  it("aguenta histórico vazio ou ausente", () => {
    expect(diasTreinados([]).size).toBe(0);
    expect(diasTreinados(undefined).size).toBe(0);
  });
});

describe("adesao30Dias", () => {
  it("devolve 30 slots terminando em hoje", () => {
    const strip = adesao30Dias([], QUARTA);
    expect(strip).toHaveLength(30);
    expect(strip[29].date).toBe("2026-12-23");
    expect(strip[0].date).toBe("2026-11-24");
  });

  it("dia sem programação é descanso", () => {
    // 24/11 cai no vão entre o ciclo de outubro e o de dezembro.
    expect(adesao30Dias([], QUARTA)[0].status).toBe("descanso");
  });

  it("dia do ciclo já passado e não marcado é perdido", () => {
    const porData = Object.fromEntries(adesao30Dias([], QUARTA).map((s) => [s.date, s.status]));
    expect(porData["2026-12-21"]).toBe("perdido");
    expect(porData["2026-12-22"]).toBe("perdido");
  });

  it("dia marcado no histórico é feito", () => {
    const porData = Object.fromEntries(adesao30Dias([{ diaId: "2026-12-21" }], QUARTA).map((s) => [s.date, s.status]));
    expect(porData["2026-12-21"]).toBe("feito");
  });

  it("hoje, ainda não marcado, é 'hoje' — nunca 'perdido'", () => {
    const hoje = adesao30Dias([], QUARTA).at(-1);
    expect(hoje.date).toBe("2026-12-23");
    expect(hoje.dia?.title).toBe("Clean & Jerk + 5 rounds");
    expect(hoje.status).toBe("hoje");
  });

  it("hoje vira 'feito' assim que é marcado", () => {
    expect(adesao30Dias([{ diaId: "2026-12-23" }], QUARTA).at(-1).status).toBe("feito");
  });
});

describe("resumo30Dias", () => {
  it("separa a janela atual da anterior", () => {
    // Hoje = 23/12. Janela atual: 24/11–23/12. Anterior: 25/10–23/11.
    const historico = [
      { diaId: "2026-12-21" }, // janela atual
      { diaId: "2026-12-22" }, // janela atual
      { diaId: "2026-11-10" }, // janela anterior
    ];
    expect(resumo30Dias(historico, QUARTA)).toEqual({ atual: 2, anterior: 1, delta: 1 });
  });

  it("ignora o que é mais velho que as duas janelas", () => {
    expect(resumo30Dias([{ diaId: "2026-10-20" }], QUARTA)).toEqual({ atual: 0, anterior: 0, delta: 0 });
  });

  it("zera sem histórico", () => {
    expect(resumo30Dias([], QUARTA)).toEqual({ atual: 0, anterior: 0, delta: 0 });
  });
});

describe("focoDosBlocos", () => {
  it("classifica os blocos de um dia de LPO concluído", () => {
    // 23/12 é dia de Clean & Jerk: tem bloco "LPO · ..." e bloco "WOD · ...".
    const foco = Object.fromEntries(focoDosBlocos([{ diaId: "2026-12-23" }]).map((b) => [b.id, b.valor]));
    expect(foco.lpo).toBe(1);
    expect(foco.metcon).toBe(1);
  });

  it("ignora mobilidade, aquecimento e desaquecimento", () => {
    // O dia 23/12 tem 6 blocos, mas só 2 são trabalho principal.
    const total = focoDosBlocos([{ diaId: "2026-12-23" }]).reduce((s, b) => s + b.valor, 0);
    expect(total).toBe(2);
  });

  it("soma vários dias e omite baldes zerados", () => {
    const foco = focoDosBlocos([{ diaId: "2026-12-21" }, { diaId: "2026-12-22" }, { diaId: "2026-12-23" }]);
    const porId = Object.fromEntries(foco.map((b) => [b.id, b.valor]));
    expect(porId.forca).toBe(2); // 21/12 e 22/12 têm bloco de Força
    expect(porId.lpo).toBe(1); // só 23/12
    expect(porId.metcon).toBe(3); // um WOD por dia
    expect(foco.every((b) => b.valor > 0)).toBe(true);
  });

  it("sem histórico não devolve balde nenhum", () => {
    expect(focoDosBlocos([])).toEqual([]);
  });

  it("todo balde tem cor", () => {
    for (const b of focoDosBlocos([{ diaId: "2026-12-23" }])) {
      expect(b.cor).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });
});

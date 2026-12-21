// Ciclo de treino CrossFit — Mayrencrosfit · Dezembro 2026 (22/12 – 17/01).
// Estilo Cross do Brasil · Coach Sergio · CF-L4.
// Cada dia tem blocos ordenados: { titulo, extra?, itens?, texto? } ou { nota }.
// Sem argolas na academia: muscle-up sempre na barra fixa (bar MU); dip vira flexão fechada ou DB floor press.
// Ver ciclo.js para o CICLO_INFO ativo e a concatenação de todos os meses.
//
// Duas diferenças em relação aos ciclos anteriores, ambas propositais:
//
// 1. A progressão é Retomada → Volume → Intensidade → Pico + Testes, em vez do
//    habitual Volume → Intensidade → Pico → Deload. Houve ~7 semanas sem
//    programação entre 02/11 e 21/12, então a semana 1 reconstrói base em
//    65–72% antes de subir. Peak de 90% três semanas depois de uma parada
//    longa é como se machuca.
// 2. Semanas 1 e 2 têm sessões curtas no Natal (24–25/12) e no Réveillon
//    (31/12–01/01), com WODs comemorativos no lugar dos lifts pesados.
//    Horário reduzido de box em feriado é realidade, não exceção.
//
// As % usam como base os números de outubro (3RM Back Squat da S3, singles de
// Snatch e C&J da S3). Depois da parada, trate-os como teto — se a barra subir
// lenta na semana 1, desconte 5%.

export const INFO_DEZEMBRO = {
  ciclo: "Ciclo Dezembro 2026",
  periodo: "22/12 – 17/01",
  inicio: "2026-12-22",
  fim: "2027-01-17",
};

export const SEMANAS_DEZEMBRO = [
  {
    id: "dez-s1",
    titulo: "Semana 1 · Retomada",
    sub: "22–27/12 · Cargas 65–72% · Reconstruir base depois da parada · Natal com sessões curtas",
    descanso: "SEG 28/12 — Descanso total",
    dias: [
      {
        date: "2026-12-22",
        dow: "TER",
        num: "22",
        title: "T2B + Back Squat + AMRAP 12",
        subtitle: "Volta ao agachamento · Core",
        blocks: [
          { titulo: "Mobilidade · 5 min", texto: "Quadril, tornozelo, torácica — mais longa que o normal, o corpo está frio de semanas" },
          { titulo: "Aquecimento · 10 min", extra: "3 rounds", itens: ["10 cal bike leve", "10 air squat + 5 goblet squat", "8 hollow rock + 5 kip swing"] },
          { titulo: "Skill · 10 min", texto: "T2B — EMOM 8: 6–8 reps unbroken (2 a menos que em outubro, de propósito)" },
          { titulo: "Força · 16 min", texto: "Back Squat 4x6 @ 68% · descanso 2min" },
          { titulo: "WOD · AMRAP 12", itens: ["10 wall ball 9/6kg", "8 box step-up 24/20\"", "6 DB hang power clean 22,5/15kg"] },
          { nota: "Primeiro dia de volta: step-up no lugar de box jump pra poupar tendão. Termine achando que dava pra fazer mais." },
        ],
      },
      {
        date: "2026-12-23",
        dow: "QUA",
        num: "23",
        title: "Power Snatch técnico + WOD curto",
        subtitle: "LPO leve · Reaprender a barra",
        blocks: [
          { titulo: "Mobilidade · 5 min", texto: "Overhead, punho, quadril" },
          { titulo: "Aquecimento · 10 min", extra: "3 rounds", itens: ["150m remo", "5 muscle snatch barra vazia", "5 OHS + 5 snatch balance leve"] },
          { titulo: "LPO · 18 min", texto: "Power Snatch 6x3 @ 65% — foco em posição, não em carga" },
          { titulo: "WOD · AMRAP 10", itens: ["8 power snatch 38/26kg", "10 T2B", "200m corrida"] },
          { nota: "Carga baixa de propósito. A técnica de snatch é a primeira coisa que some numa parada longa e a primeira que volta." },
        ],
      },
      {
        date: "2026-12-24",
        dow: "QUI",
        num: "24",
        title: "Véspera de Natal — sessão curta",
        subtitle: "Engine · 35 min no total",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Livre" },
          { titulo: "Aquecimento · 6 min", itens: ["3 min bike progressiva", "10 air squat + 10 push-up"] },
          { titulo: "WOD · AMRAP 16", extra: "ritmo conversável", itens: ["12 cal remo", "9 burpee", "6 KB swing 24/16kg"] },
          { titulo: "Core · 5 min", texto: "3 rounds: 20s plank + 10 sit-up" },
          { nota: "Dá pra entrar e sair do box em 35 min. Hoje o treino não é o evento principal do dia." },
        ],
      },
      {
        date: "2026-12-25",
        dow: "SEX",
        num: "25",
        title: "\"12 Dias de Natal\"",
        subtitle: "WOD comemorativo · Clássico de box",
        blocks: [
          { titulo: "Mobilidade · 5 min", texto: "Ombro, quadril, punho" },
          { titulo: "Aquecimento · 8 min", extra: "2 rounds", itens: ["200m corrida", "10 air squat + 8 push-up", "10 KB swing leve"] },
          {
            titulo: "WOD · \"12 Dias de Natal\" · For time",
            extra: "cap 35 · estilo contagem crescente, igual à música",
            itens: [
              "1 bar muscle-up (ou 2 C2B)",
              "2 thruster 43/30kg",
              "3 burpee over bar",
              "4 pull-up",
              "5 KB swing 24/16kg",
              "6 box jump 24/20\"",
              "7 wall ball 9/6kg",
              "8 T2B",
              "9 push press 43/30kg",
              "10 cal remo",
              "11 double-under",
              "12 air squat",
            ],
          },
          { nota: "Round 1 = movimento 1. Round 2 = movimentos 2 e 1. Round 3 = 3, 2, 1. E assim até o 12 — termina com os 12 de volta ao 1, igual à música. Feliz Natal 🎄" },
        ],
      },
      {
        date: "2026-12-26",
        dow: "SÁB",
        num: "26",
        title: "Deadlift + chipper moderado",
        subtitle: "Cadeia posterior · Volume controlado",
        blocks: [
          { titulo: "Mobilidade · 5 min", texto: "Isquios, glúteo, lombar" },
          { titulo: "Aquecimento · 10 min", extra: "3 rounds", itens: ["200m corrida", "10 good morning barra vazia", "10 KB deadlift + 8 RDL leve"] },
          { titulo: "Força · 16 min", texto: "Deadlift 4x6 @ 65% · descanso 2min" },
          { titulo: "WOD · For time", extra: "cap 16", itens: ["40 box step-up 24/20\"", "30 KB swing 24/16kg", "20 alternating DB snatch 22,5/15kg", "10 burpee over DB"] },
          { nota: "65% no deadlift depois de semanas parado já é bastante — a lombar é o que mais perde condicionamento numa pausa." },
        ],
      },
      {
        date: "2026-12-27",
        dow: "DOM",
        num: "27",
        title: "Z2 longo",
        subtitle: "Endurance · Base aeróbica",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Livre — pontos mais doloridos da semana" },
          { titulo: "WOD · 40 min contínuo", extra: "tudo em Z2, conversável", itens: ["15 min corrida", "15 min remo", "10 min Echo Bike"] },
          { nota: "Nada de intervalado nessa primeira semana — só base. Se não conseguir falar frases inteiras, está rápido demais." },
        ],
      },
    ],
  },
  {
    id: "dez-s2",
    titulo: "Semana 2 · Volume",
    sub: "29/12–03/01 · Cargas 72–78% · Virada de ano com WODs comemorativos",
    descanso: "SEG 04/01 — Descanso total",
    dias: [
      {
        date: "2026-12-29",
        dow: "TER",
        num: "29",
        title: "HSPU + Back Squat + AMRAP 15",
        subtitle: "Ginástica de empurrar · Força",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Ombro, punho, tornozelo" },
          { titulo: "Aquecimento · 8 min", extra: "3 rounds", itens: ["10 cal bike", "10 push-up + 20s wall hold", "10 goblet squat"] },
          { titulo: "Skill · 10 min", texto: "HSPU strict — 5 séries de máx reps -2 · descanso 90s" },
          { titulo: "Força · 16 min", texto: "Back Squat 5x5 @ 75% · descanso 2min" },
          { titulo: "WOD · AMRAP 15", itens: ["12 wall ball 9/6kg", "9 box jump-over 24/20\"", "6 push press 47,5/33kg"] },
          { nota: "Box jump-over volta hoje — se o tendão reclamou no dia 22, mantenha o step-up." },
        ],
      },
      {
        date: "2026-12-30",
        dow: "QUA",
        num: "30",
        title: "Squat Snatch + WOD de barra",
        subtitle: "LPO · Subindo carga",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Overhead, quadril, tornozelo" },
          { titulo: "Aquecimento · 8 min", extra: "3 rounds", itens: ["150m remo", "5 snatch balance + 5 OHS leve", "3 snatch pull + 3 hang snatch"] },
          { titulo: "LPO · 18 min", texto: "Squat Snatch — 6 séries subindo até 75%" },
          { titulo: "WOD · 3 rounds for time", extra: "cap 12", itens: ["10 OHS 43/30kg", "12 T2B", "200m corrida"] },
          { nota: "Primeiro squat snatch do ciclo. Se a recepção no buraco estiver instável, fique no power e desça a carga." },
        ],
      },
      {
        date: "2026-12-31",
        dow: "QUI",
        num: "31",
        title: "Réveillon — último WOD do ano",
        subtitle: "Engine · Sessão curta",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Livre" },
          { titulo: "Aquecimento · 6 min", itens: ["3 min remo progressivo", "10 air squat + 8 burpee leve"] },
          { titulo: "WOD · 4 blocos de 3 min", extra: "1 min de descanso entre blocos · 16 min no total", itens: ["Bloco 1: máx cal remo", "Bloco 2: máx burpee over rower", "Bloco 3: máx cal Echo Bike", "Bloco 4: máx wall ball 9/6kg"] },
          { nota: "Curto, intenso e fora até o meio-dia. Anote os 4 números — vão servir de comparação no fim do ciclo." },
        ],
      },
      {
        date: "2027-01-01",
        dow: "SEX",
        num: "01",
        title: "\"2027\" — WOD de ano novo",
        subtitle: "Comemorativo · Em dupla ou solo",
        blocks: [
          { titulo: "Mobilidade · 5 min", texto: "Geral, sem pressa" },
          { titulo: "Aquecimento · 8 min", extra: "2 rounds", itens: ["200m corrida", "10 air squat + 10 push-up", "10 KB swing leve"] },
          {
            titulo: "WOD · \"2027\" · For time",
            extra: "cap 30 · em dupla dividindo livre, ou solo com metade das reps",
            itens: ["2027m remo", "20 bar muscle-up (ou 30 C2B)", "27 clean & jerk 61/43kg", "2027m... brincadeira — 227m corrida pra fechar"],
          },
          { nota: "Ano novo, barra na mão. Em dupla, revezamento livre no remo e trocas curtas no C&J." },
        ],
      },
      {
        date: "2027-01-02",
        dow: "SÁB",
        num: "02",
        title: "Deadlift + Partner WOD longo",
        subtitle: "Força posterior · Volume dividido",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Isquios, glúteo, lombar" },
          { titulo: "Aquecimento · 8 min", extra: "3 rounds", itens: ["10 cal remo", "10 good morning + 10 RDL leve", "10 hollow rock"] },
          { titulo: "Força · 16 min", texto: "Deadlift 4x5 @ 75% · descanso 2min" },
          { titulo: "WOD · AMRAP 20", extra: "em dupla, dividindo livre (ou solo com metade das reps)", itens: ["40 cal Echo Bike", "30 box jump-over 24/20\"", "30 DB snatch alternado 22,5/15kg", "20 T2B", "10 devil press 22,5/15kg"] },
          { nota: "Trocas curtas e frequentes — ninguém deve ficar mais de 30s na fila." },
        ],
      },
      {
        date: "2027-01-03",
        dow: "DOM",
        num: "03",
        title: "Corrida intervalada Z2/Z3",
        subtitle: "Endurance",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Quadril, panturrilha, tibial" },
          { titulo: "WOD · 38 min", itens: ["10 min corrida Z2 contínua", "5x (400m Z3 forte / 200m caminhada)", "8 min corrida Z2 contínua"] },
          { nota: "Primeiro intervalado do ciclo. Postura alta, cadência ~180." },
        ],
      },
    ],
  },
  {
    id: "dez-s3",
    titulo: "Semana 3 · Intensidade",
    sub: "05–10/01 · Cargas 80–85% · Menos reps, mais peso · WODs mais densos",
    descanso: "SEG 11/01 — Descanso total",
    dias: [
      {
        date: "2027-01-05",
        dow: "TER",
        num: "05",
        title: "C2B + Back Squat pesado + AMRAP 13",
        subtitle: "Ginástica de tração · Força",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Lat, peitoral na barra, torácica" },
          { titulo: "Aquecimento · 8 min", extra: "3 rounds", itens: ["10 cal bike", "8 scap pull-up + 5 strict pull-up", "10 alternating lunge"] },
          { titulo: "Skill · 10 min", texto: "C2B — EMOM 8: 5–7 reps unbroken" },
          { titulo: "Força · 16 min", texto: "Back Squat 5x3 @ 82% · descanso 2min30" },
          { titulo: "WOD · AMRAP 13", itens: ["8 thruster 47,5/33kg", "150m corrida", "8 front squat 47,5/33kg", "150m corrida"] },
          { nota: "Mesma barra nos dois movimentos — o front squat vem com a perna já destruída do thruster." },
        ],
      },
      {
        date: "2027-01-06",
        dow: "QUA",
        num: "06",
        title: "Snatch pesado + WOD overhead",
        subtitle: "LPO · Overhead sob fadiga",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Overhead, quadril, tornozelo" },
          { titulo: "Aquecimento · 8 min", extra: "3 rounds", itens: ["150m remo", "5 snatch balance + 5 OHS leve", "3 snatch pull + 3 hang snatch"] },
          { titulo: "LPO · 16 min", texto: "Squat Snatch — 5x2 @ 80% · descanso 2min" },
          { titulo: "WOD · 4 rounds for time", extra: "cap 13", itens: ["10 OHS 47,5/33kg", "12 T2B", "200m corrida"] },
          { nota: "Um round a mais e 4,5kg a mais que na semana 2 — mesma estrutura, dose maior." },
        ],
      },
      {
        date: "2027-01-07",
        dow: "QUI",
        num: "07",
        title: "Intervalado 40/20 + bar MU sob fadiga",
        subtitle: "Engine anaeróbio",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Lat, torácica, panturrilha" },
          { titulo: "Aquecimento · 8 min", extra: "3 rounds", itens: ["200m corrida progressiva", "5 C2B + 8 push-up", "10 air squat com salto"] },
          { titulo: "Skill · 10 min", texto: "Bar muscle-up — 6 séries de 2–4 reps, qualidade acima de quantidade" },
          { titulo: "WOD · 4 blocos de 5 min", extra: "40s ON / 20s OFF · 90s entre blocos", itens: ["Bloco 1: máx cal remo", "Bloco 2: máx burpee to target", "Bloco 3: máx cal SkiErg", "Bloco 4: máx cal Echo Bike"] },
          { nota: "Compare o bloco de remo com o do dia 31/12 — mesma janela, agora com 3 semanas de base em cima." },
        ],
      },
      {
        date: "2027-01-08",
        dow: "SEX",
        num: "08",
        title: "C&J + \"DT\"",
        subtitle: "LPO · Benchmark de barra",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Front rack, punho, quadril" },
          { titulo: "Aquecimento · 8 min", extra: "3 rounds", itens: ["10 cal bike", "5 front squat + 5 push jerk leve", "3 clean dead + 3 hang clean"] },
          { titulo: "LPO · 16 min", texto: "Clean & Jerk — 5x2 @ 80% · descanso 2min" },
          { titulo: "Benchmark · \"DT\" · 5 rounds for time", extra: "cap 12", itens: ["12 deadlift 70/47,5kg", "9 hang power clean", "6 push jerk"] },
          { nota: "Referência: \"DT\" (herói). Mesma barra nos três movimentos — o push jerk é o gargalo, então divida o hang clean antes de precisar." },
        ],
      },
      {
        date: "2027-01-09",
        dow: "SÁB",
        num: "09",
        title: "Deadlift + chipper pesado",
        subtitle: "Força · Resistência total",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Isquios, lombar, glúteo" },
          { titulo: "Aquecimento · 8 min", extra: "3 rounds", itens: ["10 cal remo", "8 RDL leve + 8 deadlift progressivo", "10 banded good morning"] },
          { titulo: "Força · 16 min", texto: "Deadlift 4x4 @ 80% · descanso 2min30" },
          { titulo: "WOD · For time", extra: "cap 20", itens: ["50 box jump-over 24/20\"", "40 KB swing 28/20kg", "30 wall ball 9/6kg", "20 alternating DB snatch 25/17,5kg", "10 bar muscle-up (ou 15 C2B)"] },
          { nota: "O bar MU no fim é de propósito — ginástica difícil com o ombro já cansado é o que aparece em prova." },
        ],
      },
      {
        date: "2027-01-10",
        dow: "DOM",
        num: "10",
        title: "Z2 misto + core",
        subtitle: "Endurance · Descarregar a semana",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Livre — foco lombar e ombro" },
          { titulo: "WOD · 3 rounds de 11 min", extra: "contínuo, sem pressa", itens: ["800m corrida Z2", "1000m remo Z2", "restante do tempo: Echo Bike leve"] },
          { titulo: "Core · 8 min", texto: "3 rounds: 30s plank + 15 sit-up + 10 superman" },
          { nota: "Semana mais densa até aqui fechada. Durma." },
        ],
      },
    ],
  },
  {
    id: "dez-s4",
    titulo: "Semana 4 · Pico + Testes",
    sub: "12–17/01 · Singles pesados e benchmarks · Medir o que a retomada reconstruiu",
    descanso: null,
    dias: [
      {
        date: "2027-01-12",
        dow: "TER",
        num: "12",
        title: "HSW + Back Squat 3RM + AMRAP 9",
        subtitle: "Teste de força de pernas",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Tornozelo, quadril, punho" },
          { titulo: "Aquecimento · 8 min", extra: "3 rounds", itens: ["10 cal bike", "10 air squat + 5 jump squat", "15s handstand hold"] },
          { titulo: "Skill · 8 min", texto: "HSW — 4 tentativas de distância máx unbroken" },
          { titulo: "Força · 18 min", texto: "Back Squat — construir até 3RM do dia (~88–90%)" },
          { titulo: "WOD · AMRAP 9", itens: ["5 bar muscle-up (ou 8 C2B + 4 flexão fechada)", "10 front squat 65/45kg (do chão)", "15 wall ball 9/6kg"] },
          { nota: "Compare o 3RM com o de 20/10. Igualar depois de 7 semanas parado já é um ótimo resultado — superar é lucro." },
        ],
      },
      {
        date: "2027-01-13",
        dow: "QUA",
        num: "13",
        title: "Snatch heavy single + \"Randy\"",
        subtitle: "LPO · Pico técnico + benchmark",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Overhead, quadril, punho" },
          { titulo: "Aquecimento · 8 min", extra: "3 rounds", itens: ["150m remo", "5 muscle snatch + 5 snatch balance", "2 snatch @ 60% subindo"] },
          { titulo: "LPO · 18 min", texto: "Squat Snatch — construir até single pesado do dia (~90%)" },
          { titulo: "Benchmark · \"Randy\" · For time", extra: "cap 10", itens: ["75 power snatch 34/24kg", "barra leve, sem parar — é teste de pulmão, não de força"] },
          { nota: "Referência: \"Randy\" (herói). Séries de 10–15 no começo e singles rápidos no fim funcionam melhor que tentar unbroken." },
        ],
      },
      {
        date: "2027-01-14",
        dow: "QUI",
        num: "14",
        title: "\"Helen\" + teste de engine",
        subtitle: "Endurance · Benchmark clássico",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Lat, torácica, quadril" },
          { titulo: "Aquecimento · 10 min", itens: ["400m corrida progressiva", "10 KB swing leve + 8 scap pull-up", "3x 20s ritmo de prova / 40s leve"] },
          { titulo: "Benchmark · \"Helen\" · 3 rounds for time", extra: "cap 12", itens: ["400m corrida", "21 KB swing 24/16kg", "12 pull-up"] },
          { titulo: "Depois · 12 min", itens: ["8 min bike muito leve (flush)", "3 rounds: 15 sit-up + 20s hollow hold"] },
          { nota: "Referência: \"Helen\". Sub-10 é bom, sub-9 é forte. Anote o tempo de cada round — a queda entre o 1º e o 3º diz mais que o total." },
        ],
      },
      {
        date: "2027-01-15",
        dow: "SEX",
        num: "15",
        title: "C&J heavy single + \"Fran\"",
        subtitle: "LPO · Pico de potência + benchmark",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Front rack, ombro, quadril" },
          { titulo: "Aquecimento · 8 min", extra: "3 rounds", itens: ["10 cal bike", "5 front squat + 5 split jerk leve", "2 C&J @ 60% subindo"] },
          { titulo: "LPO · 18 min", texto: "Clean & Jerk — construir até single pesado do dia (~90%)" },
          { titulo: "Benchmark · \"Fran\" · 21-15-9", extra: "cap 8", itens: ["Thruster 43/30kg", "Pull-up"] },
          { nota: "Referência: \"Fran\". O benchmark mais famoso do CrossFit e o mais honesto — não dá pra esconder nada nele." },
        ],
      },
      {
        date: "2027-01-16",
        dow: "SÁB",
        num: "16",
        title: "Deadlift 3x3 + chipper de fechamento",
        subtitle: "Força · Último dia pesado do ciclo",
        blocks: [
          { titulo: "Mobilidade · 3 min", texto: "Isquios, lombar, glúteo" },
          { titulo: "Aquecimento · 8 min", extra: "3 rounds", itens: ["10 cal remo", "8 RDL leve + 8 deadlift progressivo", "10 banded good morning"] },
          { titulo: "Força · 15 min", texto: "Deadlift 3x3 @ 85% · descanso 3min" },
          { titulo: "WOD · For time", extra: "cap 22", itens: ["60 double-under", "50 wall ball 9/6kg", "40 cal remo", "30 box jump-over 24/20\"", "20 devil press 22,5/15kg", "10 bar muscle-up (ou 15 C2B)"] },
          { nota: "Fecha o ciclo com tudo que foi treinado. Depois disso, só Z2 no domingo." },
        ],
      },
      {
        date: "2027-01-17",
        dow: "DOM",
        num: "17",
        title: "Z2 livre + revisão do ciclo",
        subtitle: "Endurance · Fechamento",
        blocks: [
          { titulo: "WOD · 30–40 min Z2", texto: "Escolha livre: corrida, bike, remo ou misto — contínuo e conversável" },
          { titulo: "Revisão do ciclo", itens: ["3RM Back Squat (12/01) vs 3RM de 20/10", "Single pesado Snatch (13/01) e C&J (15/01) vs outubro", "Tempos: DT, Randy, Helen, Fran", "Blocos de remo: 31/12 vs 07/01"] },
          { nota: "Esses números viram a base de % do próximo ciclo. Se o 3RM voltou ao nível de outubro, a retomada funcionou — pode programar fevereiro já em padrão normal." },
        ],
      },
    ],
  },
];

// Ciclo de treino CrossFit — Mayrencrosfit · Dezembro 2026 (22/12 – 17/01).
// Estilo Cross do Brasil · Coach Sergio · CF-L4.
// Cada dia tem blocos ordenados: { titulo, extra?, itens?, texto? } ou { nota }.
// Sem argolas na academia: muscle-up sempre na barra fixa (bar MU); dip vira flexão fechada ou DB floor press.
// Ver ciclo.js para o CICLO_INFO ativo e a concatenação de todos os meses.
//
// Três diferenças em relação aos ciclos anteriores, todas propositais:
//
// 1. A progressão é Retomada → Volume → Intensidade → Pico + Testes, em vez do
//    habitual Volume → Intensidade → Pico → Deload. Houve ~7 semanas sem
//    programação entre 02/11 e 21/12, então a semana 1 reconstrói base em
//    65–72% antes de subir. Peak de 90% três semanas depois de uma parada
//    longa é como se machuca.
// 2. A semana 2 tem sessões curtas no Réveillon (31/12–01/01), com WODs
//    comemorativos no lugar dos lifts pesados. Horário reduzido de box em
//    feriado é realidade, não exceção.
// 3. A SEMANA 1 (21–27/12) tem 7 dias, com treino na segunda, e segue regras
//    próprias trazidas do planejamento do Sergio: sem argolas, sem bar
//    muscle-up e sem corda; Ski erg trocado por Echo Bike ou remo; corrida
//    todo dia; Clean e Snatch em dias separados; deadlift só no sábado. Cada
//    WOD traz tabela de escalas (RX+/RX/Intermediário/Iniciante) em `escalas`.
//
//    Três dias dessa semana foram refeitos depois, com a semana já em curso:
//
//    23/12 era Snatch e virou o Clean & Jerk que estava marcado pra sexta.
//    O Sergio antecipou esse treino porque a academia não abre no Natal, e
//    o dia aqui acompanha o que ele realmente fez — senão o histórico
//    guardaria o foco errado. O Snatch saiu desta semana (Clean e Snatch não
//    dividem o mesmo dia) e volta em 30/12.
//
//    24/12 saiu do formato Hyrox (sem trenó nem farmer carry) e virou HSPU +
//    corrida + handstand walk, pra começar a recuperar o ombro, e sem wall
//    ball porque já houve wall ball em 22 e 23.
//
//    25/12 virou treino de rua, pelo mesmo Natal que moveu o Clean & Jerk.
//
//    Nenhum dos três usa barra fixa — a pegada está sendo poupada.
//    As semanas 2 a 4 ainda seguem o padrão antigo — segunda de descanso,
//    com bar muscle-up e double-under. Alinhar o resto do mês a essas regras
//    novas é um trabalho que ficou em aberto, por escolha.
//
// As % usam como base os números de outubro (3RM Back Squat da S3, singles de
// Snatch e C&J da S3). Depois da parada, trate-os como teto — se a barra subir
// lenta na semana 1, desconte 5%.

export const INFO_DEZEMBRO = {
  ciclo: "Ciclo Dezembro 2026",
  periodo: "21/12 – 17/01",
  inicio: "2026-12-21",
  fim: "2027-01-17",
  rodape:
    "Retomada depois de 7 semanas parado · Semana 1: 7 dias, ~60 min por sessão, RPE 6–7, corrida todo dia, sem bar muscle-up nem corda · Semanas 2–4: segunda de descanso · Clean e Snatch em dias separados · Deadlift só no sábado · Sem argolas",
};

export const SEMANAS_DEZEMBRO = [
  {
    id: "dez-s1",
    titulo: "Semana 1 · Retomada",
    sub: "21–27/12 · Cargas 65–72% · RPE 6–7, deixe 3–4 reps na reserva · ~60 min por sessão · Corrida todo dia",
    descanso: null,
    dias: [
      {
        date: "2026-12-21",
        dow: "SEG",
        num: "21",
        title: "Empurrar + motor",
        subtitle: "Strict Press · Push Press · Corrida + remo",
        blocks: [
          { titulo: "Mobilidade · 3 min", itens: ["Rotação torácica no chão — 1 min", "Alongamento de peitoral na parede — 1 min", "Dislocate com PVC — 1 min"] },
          { titulo: "Aquecimento específico · 8 min", itens: ["2 voltas: 200m corrida leve + 10 PVC press + 10 air squat + 10 escápula na barra", "Progressão na barra vazia: 5 strict press + 5 push press + 5 push jerk x2"] },
          {
            titulo: "Força · Strict Press + Push Press · 18 min",
            texto: "Strict Press 4x6 @ 65% · descanso 2min",
            itens: ["Push Press 4x4 @ 70% do PP · descanso 2min", "Foco: tronco firme, cotovelo à frente na pegada, barra sobe em linha reta"],
          },
          {
            titulo: "WOD · RETOMADA",
            extra: "4 rounds for time · cap 18",
            itens: ["400m corrida", "12 DB push press 22,5/15kg", "15 cal remo", "10 burpee"],
            escalas: [
              ["RX+", "22,5/15kg + 12 burpee over DB"],
              ["RX", "22,5/15kg"],
              ["Intermediário", "17,5/10kg · 12 cal"],
              ["Iniciante", "12,5/7,5kg · 300m · 10 cal · 6 burpee"],
            ],
          },
          { nota: "Estratégia: ritmo de 70–75%, cada round em 3:30–4:00. A corrida não é sprint — é pra recuperar do bloco de ombro." },
          { titulo: "Desaquecimento", texto: "5 min Echo Bike leve + alongamento de ombro e tríceps" },
        ],
      },
      {
        date: "2026-12-22",
        dow: "TER",
        num: "22",
        title: "Agachamento + ginástica",
        subtitle: "Back Squat · T2B · C2B",
        blocks: [
          { titulo: "Mobilidade · 3 min", itens: ["Cossack squat — 1 min", "Couch stretch — 1 min por perna"] },
          { titulo: "Aquecimento específico · 8 min", itens: ["3 voltas: 200m corrida + 10 goblet squat leve + 8 kip swing + 5 pull-up estrito", "Back Squat: barra vazia x10, 40% x5, 55% x3"] },
          {
            titulo: "Força · Back Squat + skill · 20 min",
            texto: "Back Squat 5x5 @ 65–70% · tempo 3-1-1-0 · descanso 2min30",
            itens: ["Skill EMOM 10: ímpar 5–8 T2B · par 3–6 C2B (qualidade, sem falha)"],
          },
          {
            titulo: "WOD · SILENT NIGHT",
            extra: "AMRAP 14",
            itens: ["200m corrida", "10 T2B", "15 wall ball 9/6kg", "8 C2B"],
            escalas: [
              ["RX+", "12 T2B · 10 C2B · 9/6kg"],
              ["RX", "Como prescrito"],
              ["Intermediário", "Hanging knee raise · pull-up com kip · 6/4kg"],
              ["Iniciante", "Knee raise no chão · ring row · 4kg · 150m"],
            ],
          },
          { nota: "Estratégia: alvo de 5–6 rounds. Quebre T2B e C2B em séries pequenas desde o round 1 (ex.: 5+5 / 4+4)." },
          { titulo: "Desaquecimento", texto: "Pigeon stretch 2 min por lado + respiração 2 min" },
        ],
      },
      {
        date: "2026-12-23",
        dow: "QUA",
        num: "23",
        title: "Clean & Jerk + 5 rounds",
        subtitle: "LPO · Metcon com barra",
        blocks: [
          { titulo: "Mobilidade · 3 min", itens: ["Front rack com banda — 1 min", "Mobilidade de quadril 90/90 — 2 min"] },
          {
            titulo: "Aquecimento específico · 8 min",
            itens: [
              "2 voltas: 200m corrida + 5 muscle clean + 5 front squat + 5 push jerk com barra vazia",
              "Clean pull + hang power clean x3, subindo até 50%",
            ],
          },
          {
            titulo: "LPO · Clean & Jerk · 15 min",
            texto: "Clean & Jerk complexo @ 65–70% — EMOM 10",
            itens: ["1 power clean + 1 hang clean + 1 jerk por minuto", "Foco: receber o clean firme e fazer o dip do jerk na vertical"],
          },
          {
            titulo: "WOD · VINTE E CINCO",
            extra: "5 rounds for time · cap 20 · 25 reps por round",
            itens: ["250m corrida", "5 clean & jerk 60/40kg", "10 wall ball 9/6kg", "10 box jump-over 60/50cm"],
            escalas: [
              ["RX+", "70/47,5kg"],
              ["RX", "60/40kg"],
              ["Intermediário", "45/30kg · step-over"],
              ["Iniciante", "DB C&J 15/10kg · 200m · step-up 50/40cm"],
            ],
          },
          { nota: "Estratégia: C&J em singles, toque e solte. Rounds em ~3:30." },
          { nota: "Este era o treino de sexta 25/12, antecipado pra cá: a academia não abre no Natal. O dia de Snatch que estava aqui saiu desta semana — o próximo é 30/12, já que Clean e Snatch não dividem o mesmo dia." },
          { titulo: "Desaquecimento", texto: "Remo leve 4 min + alongamento de posterior e quadril" },
        ],
      },
      {
        date: "2026-12-24",
        dow: "QUI",
        num: "24",
        title: "HSPU + corrida e parada de mão",
        subtitle: "Ginástica de ombro · Motor",
        blocks: [
          { titulo: "Mobilidade · 3 min", itens: ["Rotação torácica no chão — 1 min", "Alongamento de ombro na parede — 1 min", "Mobilidade de punho — 1 min"] },
          {
            titulo: "Aquecimento específico · 10 min",
            itens: [
              "5 min de máquina progressiva (Echo Bike ou remo) — Z1 até Z2",
              "2 voltas: 200m corrida leve + 8 push-up + 20s handstand hold na parede",
            ],
          },
          {
            titulo: "Técnica · HSPU · 10 min",
            texto: "Qualidade, sem pressa — cada tentativa vale mais que a contagem",
            itens: [
              "5 subidas na parede, segurando 10s encaixado em cima",
              "5x3 HSPU negativo, descida em 3s (ou box HSPU se o ombro reclamar)",
            ],
          },
          {
            titulo: "Força · HSPU · 10 min",
            texto: "5 séries de 3–5 reps · descanso 90s",
            itens: ["Estrito enquanto sair limpo; kipping quando travar", "Parar a série com 1 rep ainda na reserva"],
          },
          {
            titulo: "WOD · PAREDE E ESTRADA",
            extra: "4 rounds for time · cap 20",
            itens: ["400m corrida", "10m handstand walk", "10 burpee over the box", "20 sit-up"],
            escalas: [
              ["RX+", "15m handstand walk · 12 burpee over the box"],
              ["RX", "Como prescrito"],
              ["Intermediário", "300m · 3 wall walk no lugar do handstand walk · 8 burpee"],
              ["Iniciante", "200m · 30s handstand hold · 8 burpee over the box · 15 sit-up"],
            ],
          },
          { nota: "Estratégia: a corrida é o descanso do ombro. Sai controlado nela pra chegar na parede com braço, não com pressa — handstand walk cansado vira tentativa desperdiçada." },
          { nota: "Dia pesado de ombro: técnica, força e depois handstand walk e burpee no WOD. Se o ombro falar mais alto, corte a série de força antes de cortar o WOD." },
          { titulo: "Desaquecimento", texto: "8 min de máquina leve + alongamento de ombro, peitoral e tríceps" },
        ],
      },
      {
        date: "2026-12-25",
        dow: "SEX",
        num: "25",
        title: "Corrida de Natal",
        subtitle: "Só rua · Sem equipamento · Academia fechada",
        blocks: [
          { titulo: "Mobilidade · 5 min", itens: ["Quadril 90/90 — 2 min", "Panturrilha na parede — 1 min", "Tornozelo e tibial — 2 min"] },
          {
            titulo: "Aquecimento · 10 min",
            itens: [
              "3 min de caminhada rápida",
              "5 min de corrida leve, subindo o ritmo aos poucos",
              "Educativos: 2x (20m skipping + 20m anfersen + 20m passada longa)",
            ],
          },
          {
            titulo: "WOD · ESTRADA DE NATAL",
            extra: "5 rounds · 800m forte / 2 min de caminhada",
            itens: [
              "800m em ritmo forte — o mesmo tempo nos 5 tiros",
              "2 min de caminhada entre eles, sem sentar",
              "~4 km de corrida no total, em torno de 30 min",
            ],
            escalas: [
              ["RX+", "6 rounds · 90s de caminhada"],
              ["RX", "Como prescrito"],
              ["Intermediário", "5x 600m · 2 min de caminhada"],
              ["Iniciante", "5x 400m · 2 min de caminhada, ou 30 min contínuos em Z2"],
            ],
          },
          {
            titulo: "Finalização · 10 min",
            texto: "3 rounds, sem pressa — só peso do corpo, nada de ombro nem de pegada",
            itens: ["20 air squat", "20 sit-up", "20 passadas alternadas"],
          },
          { nota: "Estratégia: escolha o ritmo pelo 5º tiro, não pelo 1º. Se o último sair mais lento que o primeiro, saiu rápido demais — a graça do treino é terminar nos mesmos segundos em que começou." },
          { nota: "Dia de rua porque a academia não abre. Sem barra, sem máquina, sem nada pra carregar: é o descanso de que o ombro e a pegada precisam depois de quinta." },
          { titulo: "Desaquecimento", texto: "5 min de caminhada leve + alongamento de posterior, panturrilha e quadril. Bom Natal! 🎄" },
        ],
      },
      {
        date: "2026-12-26",
        dow: "SÁB",
        num: "26",
        title: "Deadlift + longo",
        subtitle: "Força de posterior · Chipper estilo Hyrox",
        blocks: [
          { titulo: "Mobilidade · 3 min", itens: ["Hamstring floss — 1 min", "Hip hinge com PVC — 1 min", "Glute bridge — 1 min"] },
          { titulo: "Aquecimento específico · 8 min", itens: ["3 voltas: 200m corrida + 10 good morning com barra + 10 KB swing leve", "Deadlift: 40% x5, 55% x3, 65% x2"] },
          {
            titulo: "Força · Deadlift · 20 min",
            texto: "Deadlift 5x4 @ 65–72% · descanso 2min30",
            itens: ["Acessório 3x10: DB RDL 2x22,5/15kg (dia do DB deadlift)"],
          },
          {
            titulo: "WOD · BOXING DAY",
            extra: "For time · cap 32",
            itens: [
              "1000m corrida",
              "50 cal remo",
              "40m sandbag lunge 20/10kg",
              "30 DB deadlift 2x22,5/15kg",
              "20m sled pull",
              "40 wall ball 9/6kg",
              "1000m corrida",
            ],
            escalas: [
              ["RX+", "Sandbag 30/20kg · 60 wall ball"],
              ["RX", "Como prescrito"],
              ["Intermediário", "DB 2x17,5/10kg · 40 cal · 30 wall ball"],
              ["Iniciante", "600m · 30 cal · sandbag 10/5kg · DB 2x12,5/7,5kg"],
            ],
          },
          { nota: "Estratégia: corrida 1 em ritmo de prova de 5km; a corrida 2 é pra esvaziar. Quebre as wall ball em 4x10 com 5 respirações entre as séries." },
          { titulo: "Desaquecimento", texto: "Rolo em posterior e glúteo, 5 min" },
        ],
      },
      {
        date: "2026-12-27",
        dow: "DOM",
        num: "27",
        title: "Aeróbico regenerativo",
        subtitle: "Z2 · Mobilidade",
        blocks: [
          { titulo: "Mobilidade · 5 min", texto: "Fluxo livre de mobilidade" },
          { titulo: "Aquecimento", texto: "Caminhada rápida de 5 min" },
          { titulo: "Sem força", texto: "Dia de recuperação ativa." },
          {
            titulo: "WOD · Z2 DOMINGO",
            extra: "35–45 min contínuos",
            itens: ["15 min corrida leve (dá pra conversar)", "15 min Echo Bike ou remo", "5–10 min caminhada inclinada ou corrida leve"],
            escalas: [
              ["RX+", "45 min"],
              ["RX", "40 min"],
              ["Intermediário", "35 min"],
              ["Iniciante", "25–30 min, com caminhada se precisar"],
            ],
          },
          { nota: "Estratégia: FC em 60–70% da máxima. Se a FC subir, diminua o ritmo. Hoje não é treino de esforço." },
          { titulo: "Desaquecimento", texto: "Alongamento completo de 10 min. Sono e hidratação pra semana 2." },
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

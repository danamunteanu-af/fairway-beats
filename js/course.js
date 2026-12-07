/**
 * Palheiro Golf, Funchal. Pars agree on the DataGolf scorecard and the 2015
 * Portugal Golf scorecard. Distances do not agree across years and tees, so
 * they are not shown. No official hole names were on the club guide.
 * Descriptions are short paraphrases of the Palheiro Nature Estate
 * hole-by-hole guide, with the guide's conflicting metre figures left out.
 * One sentence on hole 6 of that page mentions "the eighth tee"; it is not
 * repeated here because it looks like a website mix-up.
 */
export const COURSE = {
  name: "Palheiro Golf",
  place: "Funchal, Madeira",
  designer: "Cabell B. Robinson",
  opened: 1993,
  par: 72,
  address: "Rua do Balancal 29, 9060-414 Funchal",
  sources: [
    {
      label: "Hole-by-hole guide",
      url: "https://www.palheironatureestate.com/palheiro-golf/the-golf-course/hole-by-hole-guide.html",
    },
    {
      label: "2026 factsheet (opened 1993, designer, par 72)",
      url: "https://www.palheironatureestate.com/images/PDFs/FactSheets/Fact_Sheet_-_Palheiro_Golf_-_2026_-_EN.pdf",
    },
    {
      label: "DataGolf scorecard (pars)",
      url: "https://scoring-pt.datagolf.pt/scripts/show_card.asp?Club=ALL&ack=8428ACK987&ncourse=032-1&stat=Y",
    },
  ],
};

export const HOLES = [
  {
    n: 1,
    par: 4,
    en: "Uphill dogleg. The club guide suggests playing right of two small bunkers, away from a deep tree-lined valley on the left. The green is elevated, with bunkers on the right.",
    pt: "Dogleg a subir. O guia do clube sugere jogar à direita de dois bunkers pequenos, longe de um vale fundo com árvores à esquerda. O green é elevado, com bunkers à direita.",
    themeEn: "Reading the land",
    themePt: "Ler o terreno",
    bias: { adult: ["geography", "science"], teen: ["geography", "science"] },
  },
  {
    n: 2,
    par: 4,
    en: "The tees sit by a line of Monterey cypresses. Rough on the right falls toward the forest, and a bunker narrows the drive. The green is open and undulating, with three bunkers on the right.",
    pt: "Os tees ficam junto a uma fila de ciprestes de Monterey. O rough à direita desce para a floresta e um bunker aperta o drive. O green é aberto e ondulado, com três bunkers à direita.",
    themeEn: "Trees of the estate",
    themePt: "Árvores da quinta",
    bias: { adult: ["science", "madeira"], teen: ["science", "school"] },
  },
  {
    n: 3,
    par: 3,
    en: "From tees among bracken, the hole drops to a long wavy green at the foot of four Monterey pines. Humps, hollows and bunkers keep the ball from rolling on easily.",
    pt: "Dos tees no meio de fetos, o buraco desce até um green longo e ondulado aos pés de quatro pinheiros de Monterey. Lombas, covas e bunkers travam a bola.",
    themeEn: "Pines and bracken",
    themePt: "Pinheiros e fetos",
    bias: { adult: ["science", "geography"], teen: ["science", "school"] },
  },
  {
    n: 4,
    par: 4,
    en: "The club calls this the local-knowledge hole: a short par 4 that still punishes a drive into the undergrowth. The fairway kicks left onto an uphill landing. The large flat green sits among agapanthus.",
    pt: "O clube chama-lhe o buraco do conhecimento local: um par 4 curto que mesmo assim castiga um drive para o mato. O fairway vira à esquerda para uma zona a subir. O green grande e plano está entre agapantos.",
    themeEn: "Madeira undergrowth",
    themePt: "Mato da Madeira",
    bias: { adult: ["madeira", "portugal"], teen: ["madeira", "portugal"] },
  },
  {
    n: 5,
    par: 3,
    en: "A downhill par 3 beside the Palheiro gardens, near American red oaks, banana trees and Australian acacias. The green tilts toward the player, with small bunkers around it.",
    pt: "Um par 3 a descer junto aos jardins do Palheiro, perto de carvalhos vermelhos da América, bananeiras e acácias da Austrália. O green inclina-se para o jogador, com bunkers pequenos.",
    themeEn: "Gardens",
    themePt: "Jardins",
    bias: { adult: ["madeira", "science", "art"], teen: ["madeira", "science", "fashion"] },
  },
  {
    n: 6,
    par: 5,
    en: "A par 5 the guide calls honest and reachable in two: drive off the hillside toward bunkers on the right. The large green sits on a hillside of proteas, the flower often sold in Funchal.",
    pt: "Um par 5 que o guia diz ser honesto e alcançável em dois: o drive sai da encosta em direção aos bunkers da direita. O green grande fica numa encosta de próteas, a flor tão vendida no Funchal.",
    themeEn: "Proteas",
    themePt: "Próteas",
    bias: { adult: ["madeira", "science"], teen: ["madeira", "music"] },
  },
  {
    n: 7,
    par: 3,
    en: "Downhill par 3. The back tees sit in a field of proteas. The guide calls the hole deceptively long. The diagonal green has a punchbowl around the pin, and the shot must carry a deep bunker on the left front.",
    pt: "Par 3 a descer. Os tees de trás estão num campo de próteas. O guia diz que o buraco é mais longo do que parece. O green em diagonal tem uma zona em taça à volta da bandeira, e a pancada tem de passar um bunker fundo à frente esquerda.",
    themeEn: "One good swing",
    themePt: "Uma boa pancada",
    bias: { adult: ["sports", "science"], teen: ["sports", "movies"] },
  },
  {
    n: 8,
    par: 4,
    en: "From high tees, the drive aims toward pot bunkers by large oak trees. A broad valley separates the landing area from a wide, shallow green, with a deep bunker on the left front.",
    pt: "De tees altos, o drive aponta para pot bunkers junto a grandes carvalhos. Um vale largo separa a zona de queda de um green amplo e pouco fundo, com um bunker fundo à frente esquerda.",
    themeEn: "Across the valley",
    themePt: "Por cima do vale",
    bias: { adult: ["geography", "history"], teen: ["geography", "friends"] },
  },
  {
    n: 9,
    par: 4,
    en: "The tee shot plays back toward the gardens across a dip. It is a dogleg, with fairway bunkers as a guide. The approach is slightly downhill to an undulating green among exotic trees.",
    pt: "A saída volta na direção dos jardins, por cima de uma cova. É um dogleg, com bunkers no fairway a servir de guia. A aproximação desce um pouco até um green ondulado entre árvores exóticas.",
    themeEn: "Turn for home",
    themePt: "Virar para casa",
    bias: { adult: ["art", "literature"], teen: ["art", "modern_family"] },
  },
  {
    n: 10,
    par: 5,
    en: "The guide calls this the shortest par 5 on the back nine, and still hard to reach in two. Plane trees line the left of a narrow fairway; a large pine stands further right. The green is elevated, long and undulating.",
    pt: "O guia diz que este é o par 5 mais curto dos segundos nove, e mesmo assim difícil de alcançar em dois. Plátanos apertam a esquerda de um fairway estreito; um pinheiro grande está mais à frente à direita. O green é elevado, longo e ondulado.",
    themeEn: "Think the shot",
    themePt: "Pensar a pancada",
    bias: { adult: ["sports", "history"], teen: ["sports", "school"] },
  },
  {
    n: 11,
    par: 3,
    en: "A par 3 to a tight green. The club guide warns that the view of the ocean and the Desertas Islands can steal your attention. Short can still work; long or wide usually means a reload.",
    pt: "Um par 3 para um green apertado. O guia avisa que a vista do oceano e das Ilhas Desertas pode roubar a atenção. Curto ainda pode resultar; longo ou aberto costuma pedir outra bola.",
    themeEn: "Ocean and Desertas",
    themePt: "Oceano e Desertas",
    bias: { adult: ["geography", "madeira"], teen: ["geography", "madeira", "music"] },
  },
  {
    n: 12,
    par: 5,
    en: "One of the holes that allows a draw off the tee. The next shots climb a long valley of ridges and hollows to an elevated green. A sentinel pine and fairway bunkers sit in the way.",
    pt: "Um dos buracos que permite um draw na saída. As pancadas seguintes sobem um vale longo de lombas e covas até um green elevado. Um pinheiro sentinela e bunkers no fairway atravessam-se no caminho.",
    themeEn: "Up the valley",
    themePt: "A subir o vale",
    bias: { adult: ["geography", "literature"], teen: ["movies", "literature"] },
  },
  {
    n: 13,
    par: 3,
    en: "The guide says this is the only par 3 that is level rather than downhill. From the back tee the shot carries steep slopes covered in lilies. Forward tees need less carry, onto a narrow approach and a fairly flat green.",
    pt: "O guia diz que este é o único par 3 plano, e não a descer. Do tee de trás a pancada tem de passar encostas íngremes cobertas de lírios. Os tees da frente pedem menos carry, para uma entrada estreita e um green bastante plano.",
    themeEn: "Lilies",
    themePt: "Lírios",
    bias: { adult: ["science", "art"], teen: ["science", "fashion"] },
  },
  {
    n: 14,
    par: 4,
    en: "Elevated tees play across a chasm. A fairway bunker on the right is the line, with more fairway hidden behind it. The approach has to carry two deep hollows. The guide says the real trouble is on the left.",
    pt: "Tees elevados jogam por cima de um desnível. Um bunker no fairway à direita marca a linha, com mais fairway escondido atrás. A aproximação tem de passar duas covas fundas. O guia diz que o problema a sério está à esquerda.",
    themeEn: "Carry the hollows",
    themePt: "Passar as covas",
    bias: { adult: ["geography", "history"], teen: ["geography", "camp_rock"] },
  },
  {
    n: 15,
    par: 5,
    en: "A par 5 that doglegs left. Hugging the left side can add distance, with trouble close by. The guide mentions a kapok tree in front of the green that has caught many balls.",
    pt: "Um par 5 em dogleg à esquerda. Raspar o lado esquerdo pode dar distância, com problemas logo ao lado. O guia fala de uma sumaúma à frente do green que já apanhou muitas bolas.",
    themeEn: "The kapok tree",
    themePt: "A sumaúma",
    bias: { adult: ["science", "madeira"], teen: ["science", "madeira"] },
  },
  {
    n: 16,
    par: 4,
    en: "The guide calls this a short par 4 about finding the right spot: the right side of the fairway opens the flag. Out of bounds runs down the left. The green is a raised plateau, with a view of the Atlantic after the putt.",
    pt: "O guia descreve um par 4 curto em que importa o sítio certo: o lado direito do fairway abre a bandeira. Há fora de limites ao longo da esquerda. O green é um planalto elevado, com vista para o Atlântico depois do putt.",
    themeEn: "Atlantic view",
    themePt: "Vista do Atlântico",
    bias: { adult: ["geography", "portugal"], teen: ["geography", "friends"] },
  },
  {
    n: 17,
    par: 4,
    en: "The guide calls this the toughest par 4 on the back nine. The fairway slopes sharply from the left and the green sits well above it, with deep grassy hollows in front.",
    pt: "O guia chama-lhe o par 4 mais difícil dos segundos nove. O fairway inclina-se com força a partir da esquerda e o green fica bem acima, com covas fundas de relva à frente.",
    themeEn: "Accuracy",
    themePt: "Precisão",
    bias: { adult: ["sports", "science"], teen: ["sports", "school"] },
  },
  {
    n: 18,
    par: 5,
    en: "Rocks in view from the tee mark the safe left edge of the landing area. The walk up opens a view of the ocean, then down to the green and the clubhouse among pines. A cypress frames the bold line at the green.",
    pt: "Rochas à vista do tee marcam o limite seguro à esquerda da zona de queda. A subida abre o oceano e, a seguir, o green e a clubhouse entre pinheiros. Um cipreste emoldura a linha ousada para o green.",
    themeEn: "Finish with a song",
    themePt: "Acabar em música",
    bias: { adult: ["madeira", "art", "portugal"], teen: ["music", "camp_rock", "movies"] },
  },
];

export const CHALLENGES = [
  {
    holes: [3, 12],
    en: "Putt with your eyes closed. Stay on the green. Your partner stands beside you, watches the ball, and tells you when to stop.",
    pt: "Putt de olhos fechados. Fiquem no green. A outra pessoa fica ao lado, vê a bola e diz quando parar.",
    tagEn: "Eyes-closed putt",
    tagPt: "Putt de olhos fechados",
  },
  {
    holes: [6, 15],
    en: "Out loud, in one English sentence, describe the view from where you are standing.",
    pt: "Em voz alta, numa frase em inglês, descrevam a vista do sítio onde estão.",
    tagEn: "Describe the view",
    tagPt: "Descrever a vista",
  },
  {
    holes: [9],
    en: "Before the next shot, give your partner one sincere compliment about their swing or their patience.",
    pt: "Antes da próxima tacada, façam um elogio a sério ao swing ou à paciência da outra.",
    tagEn: "One compliment",
    tagPt: "Um elogio",
  },
  {
    holes: [18],
    en: "After the last putt: a high-five and a silly bow. You are off the course.",
    pt: "Depois do último putt: um high-five e uma vénia parva. Já saíram do campo.",
    tagEn: "Championship bow",
    tagPt: "Vénia de campeãs",
  },
];

export function challengeFor(holeNumber) {
  return CHALLENGES.find((c) => c.holes.includes(holeNumber)) || null;
}

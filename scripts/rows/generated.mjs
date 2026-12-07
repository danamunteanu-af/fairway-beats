import { item } from "./parse.mjs";

/** Stable country facts. ptOf is the Portuguese "of" phrase used after "capital". */
const PLACES = [
  ["Portugal", "Portugal", "de Portugal", "Lisbon", "Lisboa", "Europe", "Europa", "famous"],
  ["Spain", "Espanha", "de Espanha", "Madrid", "Madrid", "Europe", "Europa", "famous"],
  ["France", "França", "de França", "Paris", "Paris", "Europe", "Europa", "famous"],
  ["Germany", "Alemanha", "da Alemanha", "Berlin", "Berlim", "Europe", "Europa", "famous"],
  ["Italy", "Itália", "da Itália", "Rome", "Roma", "Europe", "Europa", "famous"],
  ["Greece", "Grécia", "da Grécia", "Athens", "Atenas", "Europe", "Europa", "famous"],
  ["Ireland", "Irlanda", "da Irlanda", "Dublin", "Dublim", "Europe", "Europa", "famous"],
  ["the United Kingdom", "Reino Unido", "do Reino Unido", "London", "Londres", "Europe", "Europa", "famous"],
  ["the Netherlands", "Países Baixos", "dos Países Baixos", "Amsterdam", "Amesterdão", "Europe", "Europa", "adult"],
  ["Belgium", "Bélgica", "da Bélgica", "Brussels", "Bruxelas", "Europe", "Europa", "adult"],
  ["Switzerland", "Suíça", "da Suíça", "Bern", "Berna", "Europe", "Europa", "adult"],
  ["Austria", "Áustria", "da Áustria", "Vienna", "Viena", "Europe", "Europa", "adult"],
  ["Poland", "Polónia", "da Polónia", "Warsaw", "Varsóvia", "Europe", "Europa", "adult"],
  ["Sweden", "Suécia", "da Suécia", "Stockholm", "Estocolmo", "Europe", "Europa", "adult"],
  ["Norway", "Noruega", "da Noruega", "Oslo", "Oslo", "Europe", "Europa", "adult"],
  ["Denmark", "Dinamarca", "da Dinamarca", "Copenhagen", "Copenhaga", "Europe", "Europa", "adult"],
  ["Finland", "Finlândia", "da Finlândia", "Helsinki", "Helsínquia", "Europe", "Europa", "adult"],
  ["Iceland", "Islândia", "da Islândia", "Reykjavik", "Reiquiavique", "Europe", "Europa", "adult"],
  ["Czechia", "Chéquia", "da Chéquia", "Prague", "Praga", "Europe", "Europa", "adult"],
  ["Hungary", "Hungria", "da Hungria", "Budapest", "Budapeste", "Europe", "Europa", "adult"],
  ["Romania", "Roménia", "da Roménia", "Bucharest", "Bucareste", "Europe", "Europa", "adult"],
  ["Croatia", "Croácia", "da Croácia", "Zagreb", "Zagrebe", "Europe", "Europa", "adult"],
  ["Ukraine", "Ucrânia", "da Ucrânia", "Kyiv", "Kiev", "Europe", "Europa", "adult"],
  ["the United States", "Estados Unidos", "dos Estados Unidos", "Washington, D.C.", "Washington, D.C.", "North America", "América do Norte", "famous"],
  ["Canada", "Canadá", "do Canadá", "Ottawa", "Otava", "North America", "América do Norte", "famous"],
  ["Mexico", "México", "do México", "Mexico City", "Cidade do México", "North America", "América do Norte", "famous"],
  ["Cuba", "Cuba", "de Cuba", "Havana", "Havana", "North America", "América do Norte", "adult"],
  ["Costa Rica", "Costa Rica", "da Costa Rica", "San José", "São José", "North America", "América do Norte", "adult"],
  ["Brazil", "Brasil", "do Brasil", "Brasília", "Brasília", "South America", "América do Sul", "famous"],
  ["Argentina", "Argentina", "da Argentina", "Buenos Aires", "Buenos Aires", "South America", "América do Sul", "famous"],
  ["Chile", "Chile", "do Chile", "Santiago", "Santiago", "South America", "América do Sul", "adult"],
  ["Peru", "Peru", "do Peru", "Lima", "Lima", "South America", "América do Sul", "adult"],
  ["Colombia", "Colômbia", "da Colômbia", "Bogotá", "Bogotá", "South America", "América do Sul", "adult"],
  ["Uruguay", "Uruguai", "do Uruguai", "Montevideo", "Montevideu", "South America", "América do Sul", "adult"],
  ["Japan", "Japão", "do Japão", "Tokyo", "Tóquio", "Asia", "Ásia", "famous"],
  ["China", "China", "da China", "Beijing", "Pequim", "Asia", "Ásia", "famous"],
  ["South Korea", "Coreia do Sul", "da Coreia do Sul", "Seoul", "Seul", "Asia", "Ásia", "famous"],
  ["India", "Índia", "da Índia", "New Delhi", "Nova Deli", "Asia", "Ásia", "famous"],
  ["Thailand", "Tailândia", "da Tailândia", "Bangkok", "Banguecoque", "Asia", "Ásia", "adult"],
  ["Vietnam", "Vietname", "do Vietname", "Hanoi", "Hanói", "Asia", "Ásia", "adult"],
  ["Indonesia", "Indonésia", "da Indonésia", "Jakarta", "Jacarta", "Asia", "Ásia", "adult"],
  ["Malaysia", "Malásia", "da Malásia", "Kuala Lumpur", "Kuala Lumpur", "Asia", "Ásia", "adult"],
  ["the Philippines", "Filipinas", "das Filipinas", "Manila", "Manila", "Asia", "Ásia", "adult"],
  ["Singapore", "Singapura", "de Singapura", "Singapore", "Singapura", "Asia", "Ásia", "adult"],
  ["Pakistan", "Paquistão", "do Paquistão", "Islamabad", "Islamabad", "Asia", "Ásia", "adult"],
  ["Bangladesh", "Bangladeche", "do Bangladeche", "Dhaka", "Daca", "Asia", "Ásia", "adult"],
  ["Nepal", "Nepal", "do Nepal", "Kathmandu", "Catmandu", "Asia", "Ásia", "adult"],
  ["Saudi Arabia", "Arábia Saudita", "da Arábia Saudita", "Riyadh", "Riade", "Asia", "Ásia", "adult"],
  ["the United Arab Emirates", "Emirados Árabes Unidos", "dos Emirados Árabes Unidos", "Abu Dhabi", "Abu Dhabi", "Asia", "Ásia", "adult"],
  ["Egypt", "Egito", "do Egito", "Cairo", "Cairo", "Africa", "África", "famous"],
  ["Morocco", "Marrocos", "de Marrocos", "Rabat", "Rabat", "Africa", "África", "famous"],
  ["Nigeria", "Nigéria", "da Nigéria", "Abuja", "Abuja", "Africa", "África", "adult"],
  ["Kenya", "Quénia", "do Quénia", "Nairobi", "Nairóbi", "Africa", "África", "adult"],
  ["Ghana", "Gana", "do Gana", "Accra", "Acra", "Africa", "África", "adult"],
  ["Ethiopia", "Etiópia", "da Etiópia", "Addis Ababa", "Adis Abeba", "Africa", "África", "adult"],
  ["Tunisia", "Tunísia", "da Tunísia", "Tunis", "Tunes", "Africa", "África", "adult"],
  ["Senegal", "Senegal", "do Senegal", "Dakar", "Dacar", "Africa", "África", "adult"],
  ["Australia", "Austrália", "da Austrália", "Canberra", "Canberra", "Oceania", "Oceânia", "famous"],
  ["New Zealand", "Nova Zelândia", "da Nova Zelândia", "Wellington", "Wellington", "Oceania", "Oceânia", "adult"],
  ["Fiji", "Fiji", "de Fiji", "Suva", "Suva", "Oceania", "Oceânia", "adult"],
];

const ELEMENTS = [
  ["H", "Hydrogen", "Hidrogénio", 1],
  ["He", "Helium", "Hélio", 2],
  ["Li", "Lithium", "Lítio", 3],
  ["C", "Carbon", "Carbono", 6],
  ["N", "Nitrogen", "Azoto", 7],
  ["O", "Oxygen", "Oxigénio", 8],
  ["F", "Fluorine", "Flúor", 9],
  ["Na", "Sodium", "Sódio", 11],
  ["Mg", "Magnesium", "Magnésio", 12],
  ["Al", "Aluminium", "Alumínio", 13],
  ["Si", "Silicon", "Silício", 14],
  ["P", "Phosphorus", "Fósforo", 15],
  ["S", "Sulfur", "Enxofre", 16],
  ["Cl", "Chlorine", "Cloro", 17],
  ["K", "Potassium", "Potássio", 19],
  ["Ca", "Calcium", "Cálcio", 20],
  ["Fe", "Iron", "Ferro", 26],
  ["Cu", "Copper", "Cobre", 29],
  ["Ag", "Silver", "Prata", 47],
  ["Au", "Gold", "Ouro", 79],
  ["Hg", "Mercury", "Mercúrio", 80],
  ["Pb", "Lead", "Chumbo", 82],
];

function pickOthers(list, self, key, n) {
  const pool = list.filter((row) => row[key] !== self);
  const out = [];
  for (const row of pool) {
    if (out.length === n) break;
    if (!out.some((x) => x[key] === row[key])) out.push(row);
  }
  // If the list is short, walk again from the other end for variety per caller.
  return out;
}

function wrongFrom(list, index, keyEn, keyPt) {
  const wrong = [];
  for (let step = 1; wrong.length < 3 && step < list.length; step++) {
    const row = list[(index + step * 3) % list.length];
    const pair = [row[keyEn], row[keyPt]];
    if (pair[0] === list[index][keyEn]) continue;
    if (wrong.some((w) => w[0] === pair[0])) continue;
    wrong.push(pair);
  }
  if (wrong.length < 3) throw new Error(`Not enough distractors for ${list[index][keyEn]}`);
  return wrong;
}

export function generatedQuestions() {
  const out = [];
  PLACES.forEach((row, index) => {
    const [en, pt, ptOf, capEn, capPt, contEn, contPt, band] = row;
    const levelCap = band === "famous" ? "teen" : "adult";
    const capWrong = wrongFrom(PLACES, index, 3, 4);
    out.push(item(
      levelCap,
      "geography",
      `What is the capital of ${en}?`,
      `Qual é a capital ${ptOf}?`,
      capEn,
      capPt,
      capWrong,
      `Look up the capital of ${en.replace(/^the /, "")}.`,
      `Procura a capital ${ptOf}.`
    ));
    const countryWrong = wrongFrom(PLACES, index, 1, 1).map((pair, i) => {
      const src = PLACES[(index + (i + 1) * 3) % PLACES.length];
      return [src[0].replace(/^the /, ""), src[1]];
    });
    // Rebuild country wrongs properly so EN has no leading "the".
    const countryWrongs = [];
    for (let step = 1; countryWrongs.length < 3; step++) {
      const src = PLACES[(index + step * 4) % PLACES.length];
      const name = src[0].replace(/^the /, "");
      if (name === en.replace(/^the /, "")) continue;
      if (countryWrongs.some((w) => w[0] === name || w[1] === src[1])) continue;
      countryWrongs.push([name, src[1]]);
    }
    out.push(item(
      "adult",
      "geography",
      `${capEn} is the capital of which country?`,
      `${capPt} é a capital de que país?`,
      en.replace(/^the /, ""),
      pt,
      countryWrongs,
      `Look up which country has ${capEn} as its capital.`,
      `Procura de que país ${capPt} é a capital.`
    ));
    const contWrongs = [
      ["Europe", "Europa"],
      ["Asia", "Ásia"],
      ["Africa", "África"],
      ["North America", "América do Norte"],
      ["South America", "América do Sul"],
      ["Oceania", "Oceânia"],
    ].filter((c) => c[0] !== contEn).slice(0, 3);
    out.push(item(
      band === "famous" ? "teen" : "adult",
      "geography",
      `Which continent is ${en} in?`,
      `Qual é o continente ${ptOf}?`,
      contEn,
      contPt,
      contWrongs,
      `Look up the continent of ${en.replace(/^the /, "")}.`,
      `Procura o continente ${ptOf}.`
    ));
  });

  const easySymbols = new Set(["H", "O", "C", "N", "Na", "Fe", "Cu", "Ag", "Au", "Ca"]);
  ELEMENTS.forEach((row, index) => {
    const [sym, en, pt, z] = row;
    const level = easySymbols.has(sym) ? "teen" : "adult";
    const cat = level === "teen" ? "school" : "science";
    const symWrong = [];
    for (let step = 1; symWrong.length < 3; step++) {
      const other = ELEMENTS[(index + step * 2) % ELEMENTS.length];
      if (symWrong.some((w) => w[0] === other[0])) continue;
      symWrong.push([other[0], other[0]]);
    }
    const ptOfEl = pt === "Prata" ? "da prata" : `do ${pt.toLowerCase()}`;
    out.push(item(
      level,
      cat,
      `What is the chemical symbol for ${en.toLowerCase()}?`,
      `Qual é o símbolo químico ${ptOfEl}?`,
      sym,
      sym,
      symWrong,
      `Look up the chemical symbol for ${en.toLowerCase()}.`,
      `Procura o símbolo químico ${ptOfEl}.`
    ));
    if (z <= 20 || sym === "Fe" || sym === "Au") {
      const nums = [z + 1, z + 2, Math.max(1, z - 1)].filter((n, i, a) => n !== z && a.indexOf(n) === i);
      while (nums.length < 3) nums.push(z + nums.length + 3);
      out.push(item(
        "adult",
        "science",
        `What is the atomic number of ${en.toLowerCase()}?`,
        `Qual é o número atómico ${pt === "Prata" ? "da prata" : `do ${pt.toLowerCase()}`}?`,
        String(z),
        String(z),
        nums.slice(0, 3).map((n) => [String(n), String(n)]),
        `Look up the atomic number of ${en.toLowerCase()}.`,
        `Procura o número atómico do ${pt.toLowerCase()}.`
      ));
    }
  });

  const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25], [9, 12, 15], [9, 40, 41], [20, 21, 29]];
  for (const [a, b, c] of triples) {
    const wrong = [c + 1, c - 1, a + b].filter((n, i, arr) => n !== c && n > 0 && arr.indexOf(n) === i).slice(0, 3);
    out.push(item(
      "teen",
      "school",
      `A right triangle has legs ${a} and ${b}. How long is the hypotenuse?`,
      `Um triângulo retângulo tem catetos ${a} e ${b}. Quanto mede a hipotenusa?`,
      String(c),
      String(c),
      wrong.map((n) => [String(n), String(n)]),
      "Use the Pythagorean theorem: a² + b² = c².",
      "Usa o teorema de Pitágoras: a² + b² = c²."
    ));
  }

  const percents = [[200, 10], [50, 20], [80, 25], [150, 10], [40, 50], [90, 10], [120, 25], [60, 15], [250, 20], [500, 2], [36, 50], [75, 20]];
  for (const [base, pct] of percents) {
    const ans = (base * pct) / 100;
    const wrong = [ans + base / 10, ans / 2, ans + pct]
      .map((n) => Math.round(n))
      .filter((n, i, arr) => n !== ans && n > 0 && arr.indexOf(n) === i)
      .slice(0, 3);
    while (wrong.length < 3) wrong.push(ans + wrong.length + 4);
    out.push(item(
      "teen",
      "school",
      `What is ${pct}% of ${base}?`,
      `Quanto é ${pct}% de ${base}?`,
      String(ans),
      String(ans),
      wrong.map((n) => [String(n), String(n)]),
      "Percent means 'out of 100'.",
      "Por cento quer dizer 'em cada 100'."
    ));
  }

  const squares = [11, 12, 13, 14, 15, 16, 20, 25];
  for (const n of squares) {
    const ans = n * n;
    const wrong = [ans + n, ans - n, (n + 1) * (n + 1)].filter((x) => x !== ans).slice(0, 3);
    out.push(item(
      "teen",
      "school",
      `What is ${n} squared?`,
      `Quanto é ${n} ao quadrado?`,
      String(ans),
      String(ans),
      wrong.map((x) => [String(x), String(x)]),
      "A square is a number multiplied by itself.",
      "O quadrado é o número multiplicado por ele mesmo."
    ));
  }

  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];
  const composites = [1, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 21, 22, 25, 27, 33, 35];
  for (let i = 0; i < primes.length; i++) {
    const ans = primes[i];
    const wrong = [composites[i], composites[i + 1], composites[i + 2]];
    const shown = [ans, ...wrong].slice().sort((a, b) => a - b).join(", ");
    out.push(item(
      "teen",
      "school",
      `Which of these numbers is prime: ${shown}?`,
      `Qual destes números é primo: ${shown}?`,
      String(ans),
      String(ans),
      wrong.map((n) => [String(n), String(n)]),
      "A prime number has exactly two positive divisors: 1 and itself. 1 is not prime.",
      "Um número primo tem exatamente dois divisores positivos: 1 e ele mesmo. O 1 não é primo."
    ));
  }

  const romans = [["I", 1], ["V", 5], ["X", 10], ["L", 50], ["C", 100], ["D", 500], ["M", 1000], ["IV", 4], ["IX", 9], ["XL", 40], ["XC", 90], ["XIV", 14], ["XX", 20], ["LV", 55], ["CD", 400]];
  romans.forEach((row, index) => {
    const wrong = [];
    for (let step = 1; wrong.length < 3; step++) {
      const other = romans[(index + step * 2) % romans.length];
      if (other[1] === row[1] || wrong.some((w) => w[0] === String(other[1]))) continue;
      wrong.push([String(other[1]), String(other[1])]);
    }
    out.push(item(
      "teen", "school",
      `What number does the Roman numeral ${row[0]} stand for?`,
      `Que número representa o algarismo romano ${row[0]}?`,
      String(row[1]), String(row[1]), wrong,
      "Roman numerals: I=1, V=5, X=10, L=50, C=100, D=500, M=1000.",
      "Algarismos romanos: I=1, V=5, X=10, L=50, C=100, D=500, M=1000."
    ));
  });

  const shapes = [["triangle", "um triângulo", 3], ["square", "um quadrado", 4], ["pentagon", "um pentágono", 5], ["hexagon", "um hexágono", 6], ["heptagon", "um heptágono", 7], ["octagon", "um octógono", 8], ["nonagon", "um eneágono", 9], ["decagon", "um decágono", 10]];
  shapes.forEach((row) => {
    const n = row[2];
    const wrong = [n - 1, n + 1, n + 2].map((x) => [String(x), String(x)]);
    out.push(item(
      "teen", "school",
      `How many sides does a ${row[0]} have?`,
      `Quantos lados tem ${row[1]}?`,
      String(n), String(n), wrong,
      "Look up the polygon name.",
      "Procura o nome do polígono."
    ));
  });

  const times = [[6, 7], [6, 8], [7, 6], [7, 8], [7, 9], [8, 6], [8, 7], [8, 9], [9, 6], [9, 7], [9, 8], [11, 3], [11, 4], [11, 5], [11, 6], [11, 7], [12, 3], [12, 4], [12, 5], [12, 6], [12, 7], [12, 8], [12, 9], [12, 11], [15, 4], [15, 6], [16, 3], [25, 4], [25, 8], [30, 6]];
  for (const [a, b] of times) {
    const ans = a * b;
    const wrong = [];
    for (const n of [ans + a, ans - b, ans + b, ans - a, (a + 1) * b, a * (b + 1), ans + 10, ans - 10]) {
      if (n !== ans && n > 0 && !wrong.includes(n)) wrong.push(n);
      if (wrong.length === 3) break;
    }
    out.push(item(
      "teen", "school",
      `What is ${a} × ${b}?`,
      `Quanto é ${a} × ${b}?`,
      String(ans), String(ans),
      wrong.map((n) => [String(n), String(n)]),
      "Multiply the two numbers.",
      "Multiplica os dois números."
    ));
  }

  const months = [["April", "abril", 30], ["June", "junho", 30], ["September", "setembro", 30], ["November", "novembro", 30], ["January", "janeiro", 31], ["March", "março", 31], ["May", "maio", 31], ["July", "julho", 31], ["August", "agosto", 31], ["December", "dezembro", 31]];
  for (const [en, pt, days] of months) {
    const wrong = [28, 29, 30, 31].filter((n) => n !== days).slice(0, 3).map((n) => [String(n), String(n)]);
    out.push(item(
      "teen", "school",
      `How many days are in ${en}?`,
      `Quantos dias tem o mês de ${pt}?`,
      String(days), String(days), wrong,
      "Thirty days have September, April, June and November. The others in this list have 31.",
      "Abril, junho, setembro e novembro têm 30 dias. Os outros desta lista têm 31."
    ));
  }
  out.push(item(
    "teen", "school",
    "How many days does February have in a common year?",
    "Quantos dias tem fevereiro num ano comum?",
    "28", "28",
    [["29", "29"], ["30", "30"], ["31", "31"]],
    "February has 29 days only in a leap year.",
    "Fevereiro tem 29 dias só num ano bissexto."
  ));

  return out;
}

void pickOthers;

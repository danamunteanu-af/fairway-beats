import {
  canAsk,
  coursePar,
  createRound,
  decideChampion,
  holeBrain,
  indexBank,
  pickQuestion,
  preferFor,
  presentQuestion,
  applyFifty,
  totalsFor,
  visibleOptionIndexes,
} from "./engine.js";
import { COURSE, HOLES, challengeFor } from "./course.js";

const KEYS = {
  settings: "fb-settings",
  round: "fb-round",
  history: "fb-history",
  learn: "fb-learn",
  seen: "fb-seen",
};

const CATS = {
  geography: ["Geography", "Geografia"],
  history: ["History", "História"],
  science: ["Science", "Ciências"],
  art: ["Art", "Arte"],
  literature: ["Literature", "Literatura"],
  food: ["Food", "Comida"],
  sports: ["Sports", "Desporto"],
  portugal: ["Portugal", "Portugal"],
  madeira: ["Madeira", "Madeira"],
  music: ["Music", "Música"],
  movies: ["Movies", "Filmes"],
  friends: ["Friends", "Friends"],
  modern_family: ["Modern Family", "Modern Family"],
  camp_rock: ["Camp Rock", "Camp Rock"],
  fashion: ["Fashion", "Moda"],
  school: ["8.º ano", "8.º ano"],
};

const UI = {
  en: {
    brand: "Fairway Beats",
    tag: "A question every shot",
    where: "Palheiro Golf · Funchal",
    start: "Start a round",
    resume: "Resume the round",
    learn: "Let's learn this",
    history: "History & season",
    how: "How to play",
    about: "Course notes",
    fresh: "Fresh questions left",
    offline: "Saved on this phone. No signal needed.",
    waiting: "Stay on this page once, until it says saved. Then the valleys are fine.",
    install: "Add to home screen",
    ios: "On iPhone: Share, then Add to Home Screen. Open it from the icon once while you still have signal.",
    holes9: "9 holes",
    holes18: "18 holes",
    adultDeck: "Adult questions",
    teenDeck: "Age-13 questions",
    names: "Names",
    go: "To the first tee",
    back: "Back",
    hole: "Hole",
    of: "of",
    par: "Par",
    theme: "Theme",
    beginners: "Beginners often need 9–10 shots each. Up to 15 shots each still earn a question.",
    onTee: "We're on the tee",
    shot: "Shot",
    penalty: "Penalty, no question",
    finishHole: "Finish hole",
    endRound: "End round",
    undo: "Undo",
    challenge: "Mini-challenge",
    didIt: "We did it (−1 each)",
    doneMark: "Challenge counted",
    jokers: "Jokers",
    skip: "Skip",
    fifty: "50/50",
    steal: "Steal",
    useJoker: "Use one joker?",
    leftAfter: "left after this",
    yes: "Yes",
    no: "Not now",
    correct: "Yes — stroke off",
    wrong: "Not quite",
    savedLearn: "Saved to Let's learn this.",
    look: "Look this up",
    picked: "You picked",
    right: "Right answer",
    next: "Next",
    raw: "Shots",
    brain: "Brain",
    toBrain: "shots → brain",
    summary: "Hole card",
    nextHole: "Next hole",
    seeChamp: "Champion of the Day",
    champTitle: "Champion of the Day",
    shared: "Both of you take the day.",
    lower: "has the lower brain score.",
    tiebreak: "wins the tie: same brain score, more correct answers.",
    underPar: "Brain score is under the course par for these holes.",
    scorecard: "Scorecard",
    home: "Home",
    wins: "Wins",
    rounds: "Rounds",
    acc: "Quiz accuracy",
    perHole: "Brain shots / hole",
    best: "Best",
    noRounds: "No finished rounds yet. The season starts on the first tee.",
    deleteRound: "Delete this round",
    learned: "Learned",
    mark: "Mark learned",
    unmark: "Still learning",
    export: "Share as text",
    copied: "Copied. Paste it into a message.",
    sharedOk: "Shared.",
    emptyLearn: "Nothing here yet. Wrong answers land on this list.",
    all: "All",
    howBody: "Pick 9 or 18 holes. After each real shot, tap that player's big button. They get one question. A correct answer takes one stroke off that hole. You both start with 3 jokers for the whole round: skip, 50/50, or steal a question from the other deck. Penalty strokes (lost ball, and so on) add a shot with no question. Scores stay on this phone.",
    aboutBody: "Pars come from two scorecards that agree. Published distances do not agree across tees and years, so they are not shown. The club guide does not give hole names. Descriptions are short paraphrases of the Palheiro Nature Estate hole-by-hole guide.",
    resetSeen: "Reset seen questions",
    resetSeenOk: "Every question is fresh again.",
    clearAll: "Erase saved rounds",
    clearSure: "Erase history, the learn list, and the round on this phone?",
    erased: "Erased on this phone.",
    sound: "Sound",
    on: "On",
    off: "Off",
    strokeOnly: "15 questions already on this hole. Stroke counted, no new question.",
    noSteal: "No question left to steal.",
    noFifty: "50/50 needs two wrong answers still showing.",
    noJokers: "No jokers left.",
    endSure: "End the round now and crown the day?",
    needHole: "Play at least one shot before ending.",
    cap: "Question cap",
    quiz: "Quiz",
    bonus: "Challenge",
    total: "Total",
    coursePar: "Course par for these holes",
    played: "Played",
    confirmEnd: "End it",
    langName: "PT",
    deckNote: "Dana's seat uses adult general-knowledge. Charisse's seat uses age-13 questions, music, shows, and 8.º ano.",
    stolen: "Stolen question",
  },
  pt: {
    brand: "Fairway Beats",
    tag: "Uma pergunta por tacada",
    where: "Palheiro Golf · Funchal",
    start: "Começar uma volta",
    resume: "Continuar a volta",
    learn: "Vamos aprender isto",
    history: "Histórico e época",
    how: "Como se joga",
    about: "Notas do campo",
    fresh: "Perguntas ainda novas",
    offline: "Guardado neste telemóvel. Já não precisam de rede.",
    waiting: "Fiquem nesta página uma vez, até dizer que ficou guardado. Depois os vales não importam.",
    install: "Adicionar ao ecrã",
    ios: "No iPhone: Partilhar e depois Adicionar ao ecrã principal. Abram pelo ícone uma vez, ainda com rede.",
    holes9: "9 buracos",
    holes18: "18 buracos",
    adultDeck: "Perguntas de adulta",
    teenDeck: "Perguntas dos 13 anos",
    names: "Nomes",
    go: "Para o primeiro tee",
    back: "Voltar",
    hole: "Buraco",
    of: "de",
    par: "Par",
    theme: "Tema",
    beginners: "Quem está a começar leva muitas vezes 9–10 tacadas cada. Até 15 tacadas cada ainda dão pergunta.",
    onTee: "Estamos no tee",
    shot: "Tacada",
    penalty: "Penalidade, sem pergunta",
    finishHole: "Fechar o buraco",
    endRound: "Terminar a volta",
    undo: "Desfazer",
    challenge: "Mini-desafio",
    didIt: "Fizemos (−1 cada)",
    doneMark: "Desafio contado",
    jokers: "Curingas",
    skip: "Saltar",
    fifty: "50/50",
    steal: "Roubar",
    useJoker: "Usar um curinga?",
    leftAfter: "restantes depois disto",
    yes: "Sim",
    no: "Agora não",
    correct: "Sim — menos uma tacada",
    wrong: "Quase",
    savedLearn: "Foi para a lista Vamos aprender isto.",
    look: "Vai ver isto",
    picked: "Escolheste",
    right: "Resposta certa",
    next: "Seguinte",
    raw: "Tacadas",
    brain: "Cérebro",
    toBrain: "tacadas → cérebro",
    summary: "Cartão do buraco",
    nextHole: "Buraco seguinte",
    seeChamp: "Título do dia",
    champTitle: "Título do dia",
    shared: "As duas levam o dia.",
    lower: "fica com o score do cérebro mais baixo.",
    tiebreak: "desempata: o mesmo score do cérebro e mais respostas certas.",
    underPar: "O score do cérebro ficou abaixo do par destes buracos.",
    scorecard: "Cartão",
    home: "Início",
    wins: "Vitórias",
    rounds: "Voltas",
    acc: "Acertos no quiz",
    perHole: "Cérebro / buraco",
    best: "Melhor",
    noRounds: "Ainda não há voltas fechadas. A época começa no primeiro tee.",
    deleteRound: "Apagar esta volta",
    learned: "Aprendido",
    mark: "Já aprendi",
    unmark: "Ainda a aprender",
    export: "Partilhar em texto",
    copied: "Copiado. Colem numa mensagem.",
    sharedOk: "Partilhado.",
    emptyLearn: "Ainda não há nada. As respostas erradas vêm para aqui.",
    all: "Todas",
    howBody: "Escolham 9 ou 18 buracos. Depois de cada tacada a sério, toquem no botão grande dessa jogadora. Ela recebe uma pergunta. Uma resposta certa tira uma tacada nesse buraco. Cada uma começa com 3 curingas para a volta inteira: saltar, 50/50, ou roubar uma pergunta do outro baralho. Penalidades (bola perdida, etc.) somam tacada sem pergunta. Os scores ficam neste telemóvel.",
    aboutBody: "Os pares vêm de dois cartões que coincidem. As distâncias publicadas não coincidem entre tees e anos, por isso não aparecem. O guia do clube não dá nomes aos buracos. As descrições são paráfrases curtas do guia buraco a buraco do Palheiro Nature Estate.",
    resetSeen: "Repor perguntas já vistas",
    resetSeenOk: "Todas as perguntas voltaram a estar novas.",
    clearAll: "Apagar voltas guardadas",
    clearSure: "Apagar histórico, a lista de estudo e a volta neste telemóvel?",
    erased: "Apagado neste telemóvel.",
    sound: "Som",
    on: "Ligado",
    off: "Desligado",
    strokeOnly: "Já houve 15 perguntas neste buraco. Tacada contada, sem pergunta nova.",
    noSteal: "Não há pergunta para roubar.",
    noFifty: "O 50/50 precisa de duas erradas ainda à vista.",
    noJokers: "Já não há curingas.",
    endSure: "Terminar a volta agora e fechar o dia?",
    needHole: "Façam pelo menos uma tacada antes de terminar.",
    cap: "Limite",
    quiz: "Quiz",
    bonus: "Desafio",
    total: "Total",
    coursePar: "Par do campo nestes buracos",
    played: "Feito",
    confirmEnd: "Terminar",
    langName: "EN",
    deckNote: "O lugar da Dana usa cultura geral de adulta. O lugar da Charisse usa perguntas dos 13 anos, música, séries e 8.º ano.",
    stolen: "Pergunta roubada",
  },
};

const app = document.querySelector("#app");
let bankIndex = null;
let questions = [];
let settings = load(KEYS.settings, {
  lang: "en",
  sound: false,
  p1: "Dana",
  p2: "Charisse",
});
let round = load(KEYS.round, null);
let history = load(KEYS.history, []);
let learn = load(KEYS.learn, []);
let seen = load(KEYS.seen, []);
let screen = "home";
let toast = "";
let toastTimer = 0;
let setup = { holes: 9, p1: settings.p1, p2: settings.p2 };
let learnFilter = "all";
let viewing = null;
let confirm = null;
let offlineReady = false;
let deferredPrompt = null;
let busy = false;
let audioCtx = null;

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function persist() {
  save(KEYS.settings, settings);
  save(KEYS.round, round);
  save(KEYS.history, history);
  save(KEYS.learn, learn);
  save(KEYS.seen, seen);
}
function lang() {
  return settings.lang === "pt" ? "pt" : "en";
}
function t(key) {
  return UI[lang()][key] || UI.en[key] || key;
}
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
}
function bi(obj) {
  if (!obj) return "";
  return obj[lang()] || obj.en || "";
}
function catName(id) {
  const pair = CATS[id] || [id, id];
  return lang() === "pt" ? pair[1] : pair[0];
}
function seenSet() {
  return new Set(seen);
}
function showToast(msg) {
  toast = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast = "";
    render();
  }, 2400);
  render();
}
function beep(ok) {
  if (!settings.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = "sine";
    o.frequency.value = ok ? 660 : 196;
    g.gain.value = 0.04;
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start();
    o.stop(audioCtx.currentTime + 0.12);
  } catch {
    /* sound is optional */
  }
}
function holeMeta(n) {
  return HOLES.find((h) => h.n === n);
}
function currentHole() {
  return round.holes[round.holeIndex];
}
function player(id) {
  return round.players.find((p) => p.id === id);
}
function otherId(id) {
  return id === "p1" ? "p2" : "p1";
}
function freshCount(level) {
  const set = seenSet();
  return bankIndex.byLevel[level].filter((q) => !set.has(q.id)).length;
}
function takeSnapshot() {
  const clone = structuredClone(round);
  clone.undo = [];
  round.undo.push({
    round: clone,
    learn: structuredClone(learn),
    seen: structuredClone(seen),
    screen,
  });
  if (round.undo.length > 15) round.undo.shift();
}
function goScreenForRound() {
  if (!round) return "home";
  if (round.status === "finished") return "champion";
  if (round.phase === "question") return "question";
  if (round.phase === "result") return "result";
  if (round.phase === "summary") return "summary";
  return "hole";
}

function startRound() {
  const p1 = setup.p1.trim() || "Dana";
  const p2 = setup.p2.trim() || "Charisse";
  settings.p1 = p1;
  settings.p2 = p2;
  round = createRound({
    holesCount: setup.holes,
    players: [
      { id: "p1", name: p1, level: "adult" },
      { id: "p2", name: p2, level: "teen" },
    ],
    courseHoles: HOLES,
  });
  screen = "hole";
  persist();
  render();
}

function shot(playerId, penalty) {
  if (!round || round.phase === "question" || round.phase === "result" || round.phase === "summary") return;
  const hole = currentHole();
  takeSnapshot();
  if (round.phase === "card") round.phase = "play";
  hole.shots[playerId] += 1;
  if (penalty || !canAsk(hole, playerId)) {
    round.phase = "play";
    persist();
    if (!penalty) showToast(t("strokeOnly"));
    else render();
    return;
  }
  const p = player(playerId);
  const prefer = preferFor(holeMeta(hole.number), p.level, hole.asked[playerId]);
  const q = pickQuestion(bankIndex, {
    level: p.level,
    prefer,
    used: new Set(round.usedIds),
    seen: seenSet(),
  });
  if (!q) {
    round.phase = "play";
    persist();
    showToast(t("strokeOnly"));
    return;
  }
  hole.asked[playerId] += 1;
  round.usedIds.push(q.id);
  if (!seen.includes(q.id)) seen.push(q.id);
  round.current = {
    ...presentQuestion(q),
    playerId,
    holeNumber: hole.number,
  };
  round.phase = "question";
  screen = "question";
  persist();
  render();
}

function answer(optionIndex) {
  if (busy || !round || round.phase !== "question") return;
  const cur = round.current;
  if (!cur || cur.hidden.includes(optionIndex)) return;
  busy = true;
  const q = bankIndex.byId.get(cur.qid);
  const hole = currentHole();
  const ok = optionIndex === q.answer;
  takeSnapshot();
  if (ok) hole.correct[cur.playerId] += 1;
  else {
    hole.wrong[cur.playerId] += 1;
    rememberWrong(q, optionIndex, cur.playerId, hole.number);
  }
  round.lastResult = {
    playerId: cur.playerId,
    qid: q.id,
    chosen: optionIndex,
    ok,
    stolen: cur.stolen,
  };
  round.phase = "result";
  screen = "result";
  beep(ok);
  persist();
  busy = false;
  render();
}

function rememberWrong(q, optionIndex, playerId, holeNumber) {
  const existing = learn.find((item) => item.qid === q.id && item.playerId === playerId);
  const entry = {
    id: existing?.id || `l-${Date.now()}-${q.id}`,
    playerId,
    playerName: player(playerId).name,
    qid: q.id,
    category: q.category,
    q: q.q,
    chosen: q.options[optionIndex],
    correct: q.options[q.answer],
    hint: q.hint,
    at: new Date().toISOString(),
    learned: false,
    hole: holeNumber,
  };
  learn = [entry, ...learn.filter((item) => item !== existing)];
}

function useJoker(kind) {
  if (!round || round.phase !== "question") return;
  const p = player(round.current.playerId);
  if (p.jokersLeft <= 0) {
    showToast(t("noJokers"));
    return;
  }
  if (kind === "fifty") {
    const next = applyFifty(round.current);
    if (!next) {
      showToast(t("noFifty"));
      return;
    }
  }
  if (kind === "steal") {
    const other = player(otherId(p.id));
    const hole = currentHole();
    const q = pickQuestion(bankIndex, {
      level: other.level,
      prefer: preferFor(holeMeta(hole.number), other.level, hole.asked[other.id] || 0),
      used: new Set(round.usedIds),
      seen: seenSet(),
    });
    if (!q) {
      showToast(t("noSteal"));
      return;
    }
  }
  confirm = { kind, left: p.jokersLeft - 1 };
  render();
}

function confirmJoker() {
  const kind = confirm?.kind;
  confirm = null;
  if (!kind || !round) return;
  const cur = round.current;
  const p = player(cur.playerId);
  if (kind === "skip") {
    takeSnapshot();
    p.jokersLeft -= 1;
    round.current = null;
    round.phase = "play";
    screen = "hole";
    persist();
    render();
    return;
  }
  if (kind === "fifty") {
    const next = applyFifty(round.current);
    if (!next) return;
    takeSnapshot();
    p.jokersLeft -= 1;
    round.current = { ...next, playerId: cur.playerId, holeNumber: cur.holeNumber };
    persist();
    render();
    return;
  }
  if (kind === "steal") {
    const other = player(otherId(p.id));
    const hole = currentHole();
    const q = pickQuestion(bankIndex, {
      level: other.level,
      prefer: preferFor(holeMeta(hole.number), other.level, hole.asked[other.id] || 0),
      used: new Set(round.usedIds),
      seen: seenSet(),
    });
    if (!q) {
      showToast(t("noSteal"));
      return;
    }
    takeSnapshot();
    p.jokersLeft -= 1;
    round.usedIds.push(q.id);
    if (!seen.includes(q.id)) seen.push(q.id);
    round.current = {
      ...presentQuestion(q),
      playerId: cur.playerId,
      holeNumber: cur.holeNumber,
      stolen: true,
    };
    persist();
    render();
  }
}

function undo() {
  if (!round?.undo?.length || round.status === "finished") return;
  const snap = round.undo.pop();
  const stack = round.undo;
  round = snap.round;
  round.undo = stack;
  learn = snap.learn;
  seen = snap.seen;
  screen = goScreenForRound();
  confirm = null;
  persist();
  render();
}

function finishHole() {
  if (!round) return;
  round.phase = "summary";
  round.current = null;
  screen = "summary";
  persist();
  render();
}

function nextHole() {
  if (!round) return;
  if (round.holeIndex + 1 >= round.holesCount) {
    crown();
    return;
  }
  round.holeIndex += 1;
  round.phase = "card";
  screen = "hole";
  persist();
  render();
}

function doChallenge() {
  const hole = currentHole();
  if (!hole || hole.challengeDone) return;
  takeSnapshot();
  hole.challengeDone = true;
  hole.bonus.p1 += 1;
  hole.bonus.p2 += 1;
  persist();
  render();
}

function playedHoles(live) {
  if (live.phase === "card") return live.holes.slice(0, live.holeIndex);
  return live.holes.slice(0, live.holeIndex + 1);
}

function crown() {
  const holes = playedHoles(round);
  if (!holes.length || holes.every((h) => h.shots.p1 + h.shots.p2 === 0)) {
    confirm = null;
    showToast(t("needHole"));
    return;
  }
  const live = structuredClone(round);
  live.holes = holes;
  live.holesCount = holes.length;
  live.status = "finished";
  live.finishedAt = new Date().toISOString();
  live.phase = "done";
  const archived = archive(live);
  history = [archived, ...history.filter((item) => item.id !== archived.id)];
  viewing = archived;
  const active = null;
  save(KEYS.history, history);
  save(KEYS.settings, settings);
  save(KEYS.learn, learn);
  save(KEYS.seen, seen);
  round = active;
  save(KEYS.round, round);
  screen = "champion";
  render();
}

function archive(live) {
  const decision = decideChampion(live);
  const selected = HOLES.slice(0, live.holesCount);
  return {
    id: live.id,
    startedAt: live.startedAt,
    finishedAt: new Date().toISOString(),
    holesCount: live.holesCount,
    players: live.players.map((p) => ({ ...p, ...totalsFor(live, p.id) })),
    holes: live.holes.map((h) => ({
      number: h.number,
      par: holeMeta(h.number).par,
      shots: h.shots,
      correct: h.correct,
      wrong: h.wrong,
      bonus: h.bonus,
      brain: { p1: holeBrain(h, "p1"), p2: holeBrain(h, "p2") },
    })),
    winnerIds: decision.winners.map((w) => w.player.id),
    shared: decision.shared,
    coursePar: coursePar(selected),
  };
}

function scoreLine(shots, brain) {
  return `${shots} → ${brain}`;
}

function render() {
  const l = lang();
  document.documentElement.lang = l === "pt" ? "pt" : "en";
  app.dataset.screen = screen;
  app.innerHTML = `<div class="screen">${topbar()}${body()}</div>${toast ? `<div class="toast" role="status">${esc(toast)}</div>` : ""}${confirm ? confirmSheet() : ""}`;
}

function topbar() {
  const holeBit = round && screen !== "home" && screen !== "setup"
    ? `<small>${esc(t("hole"))} ${round.status === "finished" ? "" : `${(round.holeIndex ?? 0) + 1}/${round.holesCount}`}</small>`
    : `<small>${esc(t("where"))}</small>`;
  return `<header class="topbar">
    <button class="brand" data-action="home" type="button">${esc(t("brand"))}${holeBit}</button>
    <div class="top-actions">
      ${round && round.status !== "finished" && round.undo?.length ? `<button class="icon-btn" type="button" data-action="undo">${esc(t("undo"))}</button>` : ""}
      <button class="lang-btn" type="button" data-action="lang">${esc(t("langName"))}</button>
    </div>
  </header>`;
}

function body() {
  if (screen === "home") return homeScreen();
  if (screen === "setup") return setupScreen();
  if (screen === "hole") return holeScreen();
  if (screen === "question") return questionScreen();
  if (screen === "result") return resultScreen();
  if (screen === "summary") return summaryScreen();
  if (screen === "champion") return championScreen();
  if (screen === "scorecard") return scorecardScreen(viewing);
  if (screen === "history") return historyScreen();
  if (screen === "learn") return learnScreen();
  if (screen === "how") return textScreen(t("how"), t("howBody"));
  if (screen === "about") return aboutScreen();
  return homeScreen();
}

function homeScreen() {
  const resume = round && round.status === "playing";
  const adultFresh = freshCount("adult");
  const teenFresh = freshCount("teen");
  const install = installBlock();
  return `<div class="hero">
      ${markSvg()}
      <h1>${esc(t("brand"))}</h1>
      <p class="lede">${esc(t("tag"))}</p>
      <p class="lede">${esc(t("where"))}</p>
    </div>
    ${offlineReady ? `<div class="banner">${esc(t("offline"))}</div>` : `<div class="banner warn">${esc(t("waiting"))}</div>`}
    <div class="stack">
      ${resume ? `<button class="btn btn-primary" type="button" data-action="resume">${esc(t("resume"))}</button>` : ""}
      <button class="btn btn-primary" type="button" data-action="setup">${esc(t("start"))}</button>
      <button class="btn" type="button" data-action="learn">${esc(t("learn"))}</button>
      <button class="btn" type="button" data-action="history">${esc(t("history"))}</button>
      <div class="row">
        <button class="btn btn-small" type="button" data-action="how">${esc(t("how"))}</button>
        <button class="btn btn-small" type="button" data-action="about">${esc(t("about"))}</button>
      </div>
    </div>
    <p class="foot">${esc(t("fresh"))}: ${esc(settings.p1)} ${adultFresh} · ${esc(settings.p2)} ${teenFresh}</p>
    ${install}
    <p class="foot"><button class="btn btn-small" type="button" data-action="sound">${esc(t("sound"))}: ${settings.sound ? esc(t("on")) : esc(t("off"))}</button></p>`;
}

function setupScreen() {
  return `<div class="card">
      <p class="kicker">${esc(t("names"))}</p>
      <p>${esc(t("deckNote"))}</p>
    </div>
    <div class="field" style="margin-top:12px">
      <label for="name-p1">${esc(t("adultDeck"))}</label>
      <input id="name-p1" data-field="p1" maxlength="20" value="${esc(setup.p1)}">
    </div>
    <div class="field">
      <label for="name-p2">${esc(t("teenDeck"))}</label>
      <input id="name-p2" data-field="p2" maxlength="20" value="${esc(setup.p2)}">
    </div>
    <div class="choice" style="margin-bottom:12px">
      <button class="btn" type="button" data-action="holes" data-holes="9" aria-pressed="${setup.holes === 9}">${esc(t("holes9"))}</button>
      <button class="btn" type="button" data-action="holes" data-holes="18" aria-pressed="${setup.holes === 18}">${esc(t("holes18"))}</button>
    </div>
    <button class="btn btn-primary" type="button" data-action="start">${esc(t("go"))}</button>
    <p class="foot"><button class="btn btn-ghost" type="button" data-action="home">${esc(t("back"))}</button></p>`;
}

function livePills() {
  if (!round) return "";
  return `<div class="live">${round.players.map((p) => {
    const hole = currentHole();
    const shots = hole ? hole.shots[p.id] : 0;
    const brain = hole ? holeBrain(hole, p.id) : 0;
    const all = totalsFor(round, p.id);
    return `<div class="pill ${p.id}"><span>${esc(p.name)}</span><b>${shots} → ${brain}</b><span class="sub">${esc(t("toBrain"))} · ${esc(t("total"))} ${all.strokes}→${all.brain}</span></div>`;
  }).join("")}</div>`;
}

function holeScreen() {
  const hole = currentHole();
  const meta = holeMeta(hole.number);
  const text = lang() === "pt" ? meta.pt : meta.en;
  const theme = lang() === "pt" ? meta.themePt : meta.themeEn;
  const challenge = challengeFor(hole.number);
  const showPlay = round.phase !== "card";
  return `${livePills()}
    <article class="card">
      <p class="kicker">${esc(t("hole"))} ${hole.number} ${esc(t("of"))} ${round.holesCount} · ${esc(t("par"))} ${meta.par}</p>
      <h2>${esc(t("hole"))} ${hole.number}</h2>
      <div class="theme">${esc(t("theme"))}: ${esc(theme)}</div>
      <p>${esc(text)}</p>
      <p class="sub">${esc(t("beginners"))}</p>
    </article>
    ${round.phase === "card" ? `<div class="stack" style="margin-top:12px"><button class="btn btn-primary" type="button" data-action="tee">${esc(t("onTee"))}</button><button class="btn btn-small" type="button" data-action="ask-end">${esc(t("endRound"))}</button></div>` : ""}
    ${showPlay ? playControls(challenge, hole) : ""}`;
}

function playControls(challenge, hole) {
  const cText = challenge ? (lang() === "pt" ? challenge.pt : challenge.en) : "";
  const cTag = challenge ? (lang() === "pt" ? challenge.tagPt : challenge.tagEn) : "";
  return `<div class="stack" style="margin-top:12px">
      ${round.players.map((p) => `<button class="btn ${p.id === "p1" ? "btn-dana" : "btn-charisse"}" type="button" data-action="shot" data-player="${p.id}">${esc(p.name)} · ${esc(t("shot"))}</button>
        <button class="btn btn-small" type="button" data-action="penalty" data-player="${p.id}">${esc(p.name)} · ${esc(t("penalty"))}</button>`).join("")}
      ${challenge ? `<article class="card"><p class="kicker">${esc(t("challenge"))} · ${esc(cTag)}</p><p>${esc(cText)}</p>
        ${hole.challengeDone ? `<p class="good">${esc(t("doneMark"))}</p>` : `<button class="btn btn-gold" type="button" data-action="challenge">${esc(t("didIt"))}</button>`}
      </article>` : ""}
      <button class="btn btn-primary" type="button" data-action="finish-hole">${esc(t("finishHole"))}</button>
      <button class="btn btn-small" type="button" data-action="ask-end">${esc(t("endRound"))}</button>
    </div>`;
}

function questionScreen() {
  const cur = round.current;
  const q = bankIndex.byId.get(cur.qid);
  const p = player(cur.playerId);
  const indexes = visibleOptionIndexes(cur);
  return `${livePills()}
    <div class="meta">
      <strong>${esc(p.name)}</strong>
      <span class="cat">${esc(catName(q.category))}</span>
    </div>
    <p class="sub">${esc(t("jokers"))}: ${p.jokersLeft}${cur.stolen ? ` · ${esc(t("stolen"))}` : ""}</p>
    <h2 class="q-text">${esc(bi(q.q))}</h2>
    <div class="stack">
      ${indexes.map((idx) => `<button class="btn option" type="button" data-action="answer" data-option="${idx}">${esc(bi(q.options[idx]))}</button>`).join("")}
    </div>
    <div class="jokers">
      <button class="btn btn-small" type="button" data-action="joker" data-joker="skip" ${p.jokersLeft ? "" : "disabled"}>${esc(t("skip"))}</button>
      <button class="btn btn-small" type="button" data-action="joker" data-joker="fifty" ${p.jokersLeft && !cur.fiftyUsed ? "" : "disabled"}>${esc(t("fifty"))}</button>
      <button class="btn btn-small" type="button" data-action="joker" data-joker="steal" ${p.jokersLeft ? "" : "disabled"}>${esc(t("steal"))}</button>
    </div>`;
}

function resultScreen() {
  const res = round.lastResult;
  const q = bankIndex.byId.get(res.qid);
  const p = player(res.playerId);
  const hole = currentHole();
  const brain = holeBrain(hole, res.playerId);
  return `${livePills()}
    <article class="card ${res.ok ? "good" : "bad"}">
      <p class="kicker">${esc(p.name)} · ${esc(catName(q.category))}</p>
      <h2>${res.ok ? esc(t("correct")) : esc(t("wrong"))}</h2>
      <p>${esc(bi(q.q))}</p>
      <p><strong>${esc(t("right"))}: ${esc(bi(q.options[q.answer]))}</strong></p>
      ${res.ok ? "" : `<p>${esc(t("savedLearn"))}</p><p class="sub">${esc(bi(q.hint))}</p>`}
      <p class="sub">${esc(t("brain"))} ${esc(t("hole")).toLowerCase()}: ${brain}</p>
    </article>
    <p style="margin-top:12px"><button class="btn btn-primary" type="button" data-action="continue">${esc(t("next"))}</button></p>`;
}

function summaryScreen() {
  const hole = currentHole();
  const meta = holeMeta(hole.number);
  const more = round.holeIndex + 1 < round.holesCount;
  return `${livePills()}
    <article class="card">
      <p class="kicker">${esc(t("summary"))}</p>
      <h2>${esc(t("hole"))} ${hole.number} · ${esc(t("par"))} ${meta.par}</h2>
      ${round.players.map((p) => `<p><strong>${esc(p.name)}</strong> · ${esc(t("raw"))} ${hole.shots[p.id]} · ${esc(t("brain"))} ${holeBrain(hole, p.id)} · ${esc(t("quiz"))} ${hole.correct[p.id]}/${hole.correct[p.id] + hole.wrong[p.id]}</p>`).join("")}
    </article>
    <p style="margin-top:12px"><button class="btn btn-primary" type="button" data-action="next-hole">${more ? esc(t("nextHole")) : esc(t("seeChamp"))}</button></p>`;
}

function championScreen() {
  const data = viewing;
  if (!data) return homeScreen();
  const names = winnerNames(data);
  const anyUnder = data.players.some((p) => p.brain < data.coursePar && data.holesCount === data.holes.length);
  return `<div class="hero">
      <div class="confetti" aria-hidden="true"><span style="left:8%">⛳</span><span style="left:28%">🎵</span><span style="left:48%">🌺</span><span style="left:68%">🧠</span><span style="left:86%">⭐</span></div>
      <h1>${esc(t("champTitle"))}</h1>
      <p class="lede">${esc(championLine(data))}</p>
      ${anyUnder ? `<p class="good">${esc(t("underPar"))}</p>` : ""}
    </div>
    <div class="stack">
      ${data.players.map((p) => `<article class="card"><h2>${esc(p.name)}</h2><p>${esc(t("raw"))} ${p.strokes} · ${esc(t("brain"))} <strong>${p.brain}</strong></p><p class="sub">${esc(t("quiz"))} ${p.correct}/${p.answered} · ${esc(t("jokers"))} ${p.jokersLeft}</p></article>`).join("")}
      <button class="btn btn-primary" type="button" data-action="open-card">${esc(t("scorecard"))}</button>
      <button class="btn" type="button" data-action="learn">${esc(t("learn"))}</button>
      <button class="btn" type="button" data-action="home">${esc(t("home"))}</button>
    </div>`;
}

function championLine(data) {
  if (data.shared) return t("shared");
  const names = winnerNames(data);
  const brains = data.players.map((p) => p.brain);
  const tied = brains.every((n) => n === brains[0]);
  return `${names} ${tied ? t("tiebreak") : t("lower")}`;
}

function winnerNames(data) {
  return data.players.filter((p) => data.winnerIds.includes(p.id)).map((p) => p.name).join(" & ");
}

function scorecardScreen(data) {
  if (!data) return historyScreen();
  const head = data.players.map((p) => `<th>${esc(p.name)}<br>${esc(t("raw"))}/${esc(t("brain"))}</th>`).join("");
  const rows = data.holes.map((h) => `<tr><td>${h.number} · ${esc(t("par"))} ${h.par}</td>${data.players.map((p) => `<td>${h.shots[p.id]}/${h.brain[p.id]}</td>`).join("")}</tr>`).join("");
  const foot = `<tr><th>${esc(t("total"))}</th>${data.players.map((p) => `<th>${p.strokes}/${p.brain}</th>`).join("")}</tr>`;
  return `<article class="card">
      <p class="kicker">${esc(COURSE.name)}</p>
      <h2>${esc(t("scorecard"))}</h2>
      <p class="sub">${esc(t("coursePar"))}: ${data.coursePar}</p>
      <table class="score-table"><thead><tr><th>${esc(t("hole"))}</th>${head}</tr></thead><tbody>${rows}${foot}</tbody></table>
    </article>
    <p class="foot"><button class="btn" type="button" data-action="history">${esc(t("history"))}</button></p>`;
}

function historyScreen() {
  const board = seasonBoard();
  const list = history.length
    ? history.map((item) => {
      const when = new Date(item.finishedAt).toLocaleDateString(lang() === "pt" ? "pt-PT" : "en-GB", { day: "numeric", month: "short" });
      const title = item.shared ? t("shared") : winnerNames(item);
      return `<button class="btn" type="button" data-action="view-round" data-id="${esc(item.id)}">${esc(when)} · ${item.holesCount} · ${esc(title)}</button>`;
    }).join("")
    : `<p>${esc(t("noRounds"))}</p>`;
  return `<article class="card"><h2>${esc(t("history"))}</h2>${board}</article>
    <div class="stack" style="margin-top:12px">${list}</div>
    <p class="foot"><button class="btn btn-small" type="button" data-action="ask-clear">${esc(t("clearAll"))}</button></p>
    <p class="foot"><button class="btn btn-small" type="button" data-action="reset-seen">${esc(t("resetSeen"))}</button></p>`;
}

function seasonBoard() {
  const map = new Map();
  for (const item of history) {
    for (const p of item.players) {
      const key = p.name.trim().toLowerCase();
      if (!map.has(key)) {
        map.set(key, { name: p.name, wins: 0, rounds: 0, brain: 0, holes: 0, correct: 0, answered: 0, best: null });
      }
      const row = map.get(key);
      row.name = p.name;
      row.rounds += 1;
      row.brain += p.brain;
      row.holes += item.holesCount;
      row.correct += p.correct;
      row.answered += p.answered;
      if (item.winnerIds.includes(p.id)) row.wins += 1;
      const per = item.holesCount ? p.brain / item.holesCount : 0;
      if (row.best === null || per < row.best) row.best = per;
    }
  }
  if (!map.size) return `<p>${esc(t("noRounds"))}</p>`;
  const rows = [...map.values()].sort((a, b) => b.wins - a.wins || a.brain / a.holes - b.brain / b.holes);
  return `<table class="score-table"><thead><tr><th></th><th>${esc(t("wins"))}</th><th>${esc(t("perHole"))}</th><th>${esc(t("acc"))}</th></tr></thead><tbody>
    ${rows.map((r) => {
      const per = (r.brain / r.holes).toFixed(1);
      const acc = r.answered ? Math.round((r.correct / r.answered) * 100) : 0;
      return `<tr><td>${esc(r.name)}</td><td>${r.wins}/${r.rounds}</td><td>${per}</td><td>${acc}%</td></tr>`;
    }).join("")}
  </tbody></table>`;
}

function learnScreen() {
  const names = [...new Set(learn.map((item) => item.playerName))];
  const chips = [`<button class="chip" type="button" data-action="learn-filter" data-filter="all" aria-pressed="${learnFilter === "all"}">${esc(t("all"))}</button>`]
    .concat(names.map((name) => `<button class="chip" type="button" data-action="learn-filter" data-filter="${esc(name)}" aria-pressed="${learnFilter === name}">${esc(name)}</button>`))
    .join("");
  const items = learn.filter((item) => learnFilter === "all" || item.playerName === learnFilter);
  const list = items.length
    ? items.map((item) => `<article class="card learn-item ${item.learned ? "learned" : ""}">
        <p class="kicker">${esc(item.playerName)} · ${esc(catName(item.category))} · ${esc(t("hole"))} ${item.hole}</p>
        <p><strong>${esc(bi(item.q))}</strong></p>
        <p class="bad">${esc(t("picked"))}: ${esc(bi(item.chosen))}</p>
        <p class="good">${esc(t("right"))}: ${esc(bi(item.correct))}</p>
        <p class="sub">${esc(bi(item.hint))}</p>
        <button class="btn btn-small" type="button" data-action="toggle-learn" data-id="${esc(item.id)}">${item.learned ? esc(t("unmark")) : esc(t("mark"))}</button>
      </article>`).join("")
    : `<p>${esc(t("emptyLearn"))}</p>`;
  return `<div class="chips">${chips}</div>
    <button class="btn btn-gold" type="button" data-action="export" ${items.length ? "" : "disabled"}>${esc(t("export"))}</button>
    <div class="stack" style="margin-top:12px">${list}</div>`;
}

function learnText(items) {
  const lines = [`Fairway Beats — ${t("learn")}`, ""];
  items.forEach((item, i) => {
    lines.push(`${i + 1}. [${catName(item.category)}] ${item.playerName}`);
    lines.push(bi(item.q));
    lines.push(`${t("picked")}: ${bi(item.chosen)}`);
    lines.push(`${t("right")}: ${bi(item.correct)}`);
    lines.push(`${t("look")}: ${bi(item.hint)}`);
    lines.push("");
  });
  return lines.join("\n");
}

async function exportLearn() {
  const items = learn.filter((item) => learnFilter === "all" || item.playerName === learnFilter);
  const text = learnText(items);
  try {
    if (navigator.share) {
      await navigator.share({ title: t("learn"), text });
      showToast(t("sharedOk"));
      return;
    }
  } catch (err) {
    if (err && err.name === "AbortError") return;
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast(t("copied"));
  } catch {
    showToast(text.slice(0, 140));
  }
}

function textScreen(title, bodyText) {
  return `<article class="card"><h2>${esc(title)}</h2><p>${esc(bodyText)}</p></article>
    <p class="foot"><button class="btn" type="button" data-action="home">${esc(t("back"))}</button></p>`;
}

function aboutScreen() {
  const links = COURSE.sources.map((s) => `<p><a href="${esc(s.url)}">${esc(s.label)}</a></p>`).join("");
  return `<article class="card">
      <h2>${esc(t("about"))}</h2>
      <p>${esc(t("aboutBody"))}</p>
      <p>${esc(COURSE.name)}, ${esc(COURSE.place)}. ${esc(COURSE.designer)}, ${COURSE.opened}. ${esc(t("par"))} ${COURSE.par}. ${esc(COURSE.address)}.</p>
      ${links}
    </article>
    <p class="foot"><button class="btn" type="button" data-action="home">${esc(t("back"))}</button></p>`;
}

function confirmSheet() {
  let message = t("useJoker");
  let yes = "yes-joker";
  if (confirm.kind === "end") {
    message = t("endSure");
    yes = "end-round";
  } else if (confirm.kind === "clear") {
    message = t("clearSure");
    yes = "clear-all";
  } else {
    message = `${t("useJoker")} ${confirm.left} ${t("leftAfter")}.`;
  }
  return `<div class="modal"><div class="sheet" role="dialog">
      <h3>${esc(message)}</h3>
      <div class="row">
        <button class="btn btn-primary" type="button" data-action="${yes}">${esc(confirm.kind === "end" ? t("confirmEnd") : t("yes"))}</button>
        <button class="btn" type="button" data-action="cancel">${esc(t("no"))}</button>
      </div>
    </div></div>`;
}

function installBlock() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (standalone) return "";
  if (deferredPrompt) {
    return `<p class="foot"><button class="btn btn-gold" type="button" data-action="install">${esc(t("install"))}</button></p>`;
  }
  if (ios) return `<p class="foot">${esc(t("ios"))}</p>`;
  return `<p class="foot">${esc(t("install"))}: browser menu → ${esc(t("install"))}.</p>`;
}

function markSvg() {
  return `<svg class="mark" viewBox="0 0 64 64" aria-hidden="true">
    <rect x="3" y="3" width="58" height="58" rx="12" fill="#fffdf8" stroke="#142018" stroke-width="3"/>
    <path d="M18 50 V14" stroke="#142018" stroke-width="3" stroke-linecap="round"/>
    <path d="M18 16 h22 l-6 7 6 7 H18" fill="#085c3a" stroke="#142018" stroke-width="2"/>
    <circle cx="44" cy="42" r="7" fill="#fffdf8" stroke="#142018" stroke-width="2"/>
    <path d="M44 36.5 v11 M40.2 39.2 c2-2 5.6-2 7.6 0 M40.2 44.8 c2 2 5.6 2 7.6 0" fill="none" stroke="#c2185b" stroke-width="1.7" stroke-linecap="round"/>
  </svg>`;
}

app.addEventListener("click", (event) => {
  const el = event.target.closest("[data-action]");
  if (!el || el.disabled) return;
  const action = el.dataset.action;
  if (action === "lang") {
    settings.lang = settings.lang === "pt" ? "en" : "pt";
    persist();
    render();
    return;
  }
  if (action === "home") {
    confirm = null;
    screen = "home";
    render();
    return;
  }
  if (action === "setup") {
    setup = { holes: 9, p1: settings.p1, p2: settings.p2 };
    screen = "setup";
    render();
    return;
  }
  if (action === "holes") {
    setup.holes = Number(el.dataset.holes);
    render();
    return;
  }
  if (action === "start") startRound();
  if (action === "resume") {
    screen = goScreenForRound();
    render();
    return;
  }
  if (action === "tee") {
    round.phase = "play";
    persist();
    render();
    return;
  }
  if (action === "shot") shot(el.dataset.player, false);
  if (action === "penalty") shot(el.dataset.player, true);
  if (action === "finish-hole") finishHole();
  if (action === "next-hole") nextHole();
  if (action === "answer") answer(Number(el.dataset.option));
  if (action === "continue") {
    round.phase = "play";
    round.current = null;
    screen = "hole";
    persist();
    render();
    return;
  }
  if (action === "joker") useJoker(el.dataset.joker);
  if (action === "yes-joker") confirmJoker();
  if (action === "cancel") {
    confirm = null;
    render();
    return;
  }
  if (action === "undo") undo();
  if (action === "challenge") doChallenge();
  if (action === "ask-end") {
    confirm = { kind: "end" };
    render();
    return;
  }
  if (action === "end-round") {
    confirm = null;
    crown();
    return;
  }
  if (action === "open-card") {
    screen = "scorecard";
    render();
    return;
  }
  if (action === "learn") {
    screen = "learn";
    render();
    return;
  }
  if (action === "history") {
    screen = "history";
    render();
    return;
  }
  if (action === "how") {
    screen = "how";
    render();
    return;
  }
  if (action === "about") {
    screen = "about";
    render();
    return;
  }
  if (action === "view-round") {
    viewing = history.find((item) => item.id === el.dataset.id) || null;
    screen = "scorecard";
    render();
    return;
  }
  if (action === "learn-filter") {
    learnFilter = el.dataset.filter;
    render();
    return;
  }
  if (action === "toggle-learn") {
    const item = learn.find((row) => row.id === el.dataset.id);
    if (item) item.learned = !item.learned;
    persist();
    render();
    return;
  }
  if (action === "export") exportLearn();
  if (action === "sound") {
    settings.sound = !settings.sound;
    persist();
    render();
    return;
  }
  if (action === "reset-seen") {
    seen = [];
    persist();
    showToast(t("resetSeenOk"));
    return;
  }
  if (action === "ask-clear") {
    confirm = { kind: "clear" };
    render();
    return;
  }
  if (action === "clear-all") {
    confirm = null;
    history = [];
    learn = [];
    round = null;
    viewing = null;
    persist();
    screen = "home";
    showToast(t("erased"));
    return;
  }
  if (action === "install" && deferredPrompt) {
    deferredPrompt.prompt();
    deferredPrompt = null;
    render();
  }
});

app.addEventListener("input", (event) => {
  const field = event.target.dataset.field;
  if (!field) return;
  setup[field] = event.target.value;
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
  if (screen === "home") render();
});

async function boot() {
  const res = await fetch("./questions.json");
  const data = await res.json();
  questions = data.questions;
  bankIndex = indexBank(questions);
  if (round && round.status === "playing") screen = "home";
  render();
  if ("serviceWorker" in navigator) {
    try {
      await navigator.serviceWorker.register("./sw.js");
      await navigator.serviceWorker.ready;
      const cache = await caches.open("fairway-beats-v3");
      const hit = await cache.match("./questions.json");
      offlineReady = Boolean(hit);
      if (screen === "home") render();
    } catch {
      offlineReady = false;
    }
  }
}

boot().catch(() => {
  app.innerHTML = `<main class="boot"><p>Could not load the question bank. Open this page once with a connection, then it stays on the phone.</p></main>`;
});

/** Pure game rules so scoring, shuffle, and question picking can be tested. */

export function shuffle(items, rng = Math.random) {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function adjustedScore(strokes, correct, bonus = 0) {
  const raw = Number(strokes) || 0;
  const takeOff = (Number(correct) || 0) + (Number(bonus) || 0);
  return Math.max(0, raw - takeOff);
}

export function indexBank(questions) {
  const byId = new Map();
  const byLevel = { adult: [], teen: [] };
  for (const q of questions) {
    byId.set(q.id, q);
    if (byLevel[q.level]) byLevel[q.level].push(q);
  }
  return { byId, byLevel, all: questions };
}

/**
 * Prefer questions never seen on this phone, then the hole theme,
 * and never a question already used in this round.
 */
export function pickQuestion(bankIndex, { level, prefer, used, seen, rng = Math.random }) {
  const pool = bankIndex.byLevel[level].filter((q) => !used.has(q.id));
  if (!pool.length) return null;
  const unseen = pool.filter((q) => !seen.has(q.id));
  let source = unseen.length ? unseen : pool;
  if (prefer && prefer.length) {
    const themed = source.filter((q) => prefer.includes(q.category));
    if (themed.length) source = themed;
  }
  const i = Math.floor(rng() * source.length);
  return source[i];
}

export function presentQuestion(question, rng = Math.random) {
  return {
    qid: question.id,
    answer: question.answer,
    order: shuffle(question.options.map((_, i) => i), rng),
    hidden: [],
    fiftyUsed: false,
    stolen: false,
  };
}

/** Hide two wrong answers. Returns null when 50/50 cannot be applied. */
export function applyFifty(presented, rng = Math.random) {
  const wrong = presented.order.filter(
    (idx) => idx !== presented.answer && !presented.hidden.includes(idx)
  );
  if (presented.fiftyUsed || wrong.length < 2) return null;
  const keep = wrong[Math.floor(rng() * wrong.length)];
  const hidden = presented.hidden.concat(wrong.filter((idx) => idx !== keep));
  return { ...presented, fiftyUsed: true, hidden };
}

export function visibleOptionIndexes(presented) {
  const hidden = new Set(presented.hidden);
  return presented.order.filter((idx) => !hidden.has(idx));
}

export function holeBrain(hole, playerId) {
  const shots = hole.shots[playerId] || 0;
  const correct = hole.correct[playerId] || 0;
  const bonus = hole.bonus[playerId] || 0;
  return adjustedScore(shots, correct, bonus);
}

export function totalsFor(round, playerId) {
  let strokes = 0;
  let correct = 0;
  let wrong = 0;
  let bonus = 0;
  let answered = 0;
  for (const hole of round.holes) {
    strokes += hole.shots[playerId] || 0;
    correct += hole.correct[playerId] || 0;
    wrong += hole.wrong[playerId] || 0;
    bonus += hole.bonus[playerId] || 0;
    answered += (hole.correct[playerId] || 0) + (hole.wrong[playerId] || 0);
  }
  return {
    strokes,
    correct,
    wrong,
    bonus,
    answered,
    brain: adjustedScore(strokes, correct, bonus),
  };
}

/** Lower brain score wins. Tie goes to more correct answers, then a shared win. */
export function decideChampion(round) {
  const scored = round.players.map((p) => ({ player: p, ...totalsFor(round, p.id) }));
  scored.sort((a, b) => a.brain - b.brain || b.correct - a.correct || a.player.name.localeCompare(b.player.name));
  const best = scored[0];
  const co = scored.filter((s) => s.brain === best.brain && s.correct === best.correct);
  return { ranked: scored, winners: co, shared: co.length > 1 };
}

export function coursePar(holes) {
  return holes.reduce((sum, h) => sum + h.par, 0);
}

export function preferFor(hole, level, nthQuestion) {
  const passions = ["music", "movies", "friends", "modern_family", "camp_rock", "fashion"];
  if (level === "teen" && nthQuestion % 3 === 2) return passions;
  if (nthQuestion % 2 === 0) return hole.bias[level] || null;
  return null;
}

export function emptyHole(number) {
  return {
    number,
    shots: { p1: 0, p2: 0 },
    correct: { p1: 0, p2: 0 },
    wrong: { p1: 0, p2: 0 },
    bonus: { p1: 0, p2: 0 },
    asked: { p1: 0, p2: 0 },
    challengeDone: false,
    log: [],
  };
}

export function createRound({ holesCount, players, courseHoles }) {
  const selected = courseHoles.slice(0, holesCount);
  return {
    id: `r-${Date.now()}`,
    startedAt: new Date().toISOString(),
    finishedAt: null,
    holesCount,
    status: "playing",
    players: players.map((p) => ({
      id: p.id,
      name: p.name,
      level: p.level,
      jokersLeft: 3,
    })),
    holeIndex: 0,
    holes: selected.map((h) => emptyHole(h.n)),
    usedIds: [],
    phase: "card",
    current: null,
    undo: [],
  };
}

export const QUESTIONS_PER_HOLE_CAP = 15;

export function canAsk(hole, playerId) {
  return (hole.asked[playerId] || 0) < QUESTIONS_PER_HOLE_CAP;
}

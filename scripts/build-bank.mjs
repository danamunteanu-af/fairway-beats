import fs from "node:fs";
import { generatedQuestions } from "./rows/generated.mjs";
import { tableQuestions } from "./rows/tables.mjs";
import { cultureQuestions } from "./rows/culture.mjs";
import { learnQuestions } from "./rows/learn.mjs";
import { boostQuestions } from "./rows/boost.mjs";

const CATS = new Set([
  "geography", "history", "science", "art", "literature", "food", "sports",
  "portugal", "madeira", "music", "movies", "friends", "modern_family",
  "camp_rock", "fashion", "school",
]);

function mulberry32(seed) {
  let a = seed >>> 0;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(items, rng) {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function norm(s) {
  return String(s).trim().replace(/\s+/g, " ").toLowerCase();
}

const raw = [
  ...generatedQuestions(),
  ...tableQuestions(),
  ...cultureQuestions(),
  ...learnQuestions(),
  ...boostQuestions(),
];

const stems = new Set();
const errors = [];
raw.forEach((q, i) => {
  if (!CATS.has(q.category)) errors.push(`bad category ${q.category} at ${i}: ${q.q.en}`);
  if (q.level !== "adult" && q.level !== "teen") errors.push(`bad level at ${i}`);
  if (!q.q.en || !q.q.pt || !q.hint.en || !q.hint.pt) errors.push(`empty text at ${i}: ${q.q.en}`);
  if (!Array.isArray(q.options) || q.options.length !== 4) errors.push(`options at ${i}`);
  const ens = q.options.map((o) => norm(o.en));
  const pts = q.options.map((o) => norm(o.pt));
  if (new Set(ens).size !== 4) errors.push(`duplicate EN option: ${q.q.en}`);
  if (new Set(pts).size !== 4) errors.push(`duplicate PT option: ${q.q.en} | ${q.q.pt}`);
  const stem = norm(q.q.en);
  if (stems.has(stem)) errors.push(`duplicate question: ${q.q.en}`);
  stems.add(stem);
  const stemPt = `pt:${norm(q.q.pt)}`;
  if (stems.has(stemPt)) errors.push(`duplicate PT question: ${q.q.pt}`);
  stems.add(stemPt);
});

if (errors.length) {
  console.error(errors.slice(0, 40).join("\n"));
  console.error(`\n${errors.length} problems`);
  process.exit(1);
}

const rng = mulberry32(20261207);
const counts = {};
const questions = raw.map((q) => {
  const key = `${q.level}:${q.category}`;
  counts[key] = (counts[key] || 0) + 1;
  const n = String(counts[key]).padStart(4, "0");
  const order = shuffle(q.options.map((_, idx) => idx), rng);
  const options = order.map((idx) => q.options[idx]);
  const answer = order.indexOf(q.answer);
  return {
    id: `${q.level === "adult" ? "a" : "t"}-${q.category}-${n}`,
    level: q.level,
    category: q.category,
    q: q.q,
    options,
    answer,
    hint: q.hint,
  };
});

const by = { adult: {}, teen: {} };
for (const q of questions) by[q.level][q.category] = (by[q.level][q.category] || 0) + 1;

const payload = {
  version: 1,
  course: "Palheiro Golf",
  generatedOn: "2026-12-07",
  total: questions.length,
  byLevel: {
    adult: questions.filter((q) => q.level === "adult").length,
    teen: questions.filter((q) => q.level === "teen").length,
  },
  byCategory: by,
  questions,
};

fs.mkdirSync(new URL("../public/", import.meta.url), { recursive: true });
fs.writeFileSync(new URL("../public/questions.json", import.meta.url), JSON.stringify(payload));
console.log(JSON.stringify({ total: payload.total, byLevel: payload.byLevel, byCategory: by }, null, 2));
if (payload.total < 1500) {
  console.error(`Bank has ${payload.total}, need at least 1500`);
  process.exit(1);
}

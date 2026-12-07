import { readFileSync } from "node:fs";

const bank = JSON.parse(readFileSync(new URL("../public/questions.json", import.meta.url), "utf8"));
const errors = [];
const stems = new Set();
if (bank.total < 1500) errors.push(`only ${bank.total}`);
for (const q of bank.questions) {
  if (![0, 1, 2, 3].includes(q.answer)) errors.push(`bad answer ${q.id}`);
  const ens = new Set(q.options.map((o) => o.en.trim().toLowerCase()));
  const pts = new Set(q.options.map((o) => o.pt.trim().toLowerCase()));
  if (ens.size !== 4 || pts.size !== 4) errors.push(`options ${q.id}`);
  const stem = q.q.en.trim().toLowerCase();
  if (stems.has(stem)) errors.push(`dup ${stem}`);
  stems.add(stem);
}
if (errors.length) {
  console.error(errors.slice(0, 20).join("\n"));
  process.exit(1);
}
console.log(`validated ${bank.total} questions`);

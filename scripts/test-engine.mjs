import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  adjustedScore,
  applyFifty,
  createRound,
  decideChampion,
  pickQuestion,
  presentQuestion,
  shuffle,
  indexBank,
  QUESTIONS_PER_HOLE_CAP,
} from "../public/js/engine.js";
import { HOLES } from "../public/js/course.js";

const bank = JSON.parse(readFileSync(new URL("../public/questions.json", import.meta.url), "utf8"));
assert.ok(bank.total >= 1500, `bank ${bank.total}`);
assert.equal(bank.questions.length, bank.total);

const seenAnswer = [0, 0, 0, 0];
const sample = bank.questions[0];
for (let i = 0; i < 2000; i++) {
  const presented = presentQuestion(sample, Math.random);
  const pos = presented.order.indexOf(sample.answer);
  seenAnswer[pos] += 1;
}
for (const count of seenAnswer) {
  assert.ok(count > 300, `shuffle stuck: ${seenAnswer.join(",")}`);
}

assert.equal(adjustedScore(10, 3, 1), 6);
assert.equal(adjustedScore(2, 5, 0), 0);

const indexed = indexBank(bank.questions);
const used = new Set();
const seen = new Set();
for (let n = 0; n < 270; n++) {
  const q = pickQuestion(indexed, { level: "adult", prefer: ["madeira"], used, seen });
  assert.ok(q, `ran out of adult questions at ${n}`);
  used.add(q.id);
  seen.add(q.id);
}
assert.equal(used.size, 270);

const round = createRound({
  holesCount: 9,
  players: [
    { id: "p1", name: "Dana", level: "adult" },
    { id: "p2", name: "Charisse", level: "teen" },
  ],
  courseHoles: HOLES,
});
assert.equal(round.players[0].jokersLeft, 3);
assert.equal(round.holes.length, 9);
assert.equal(QUESTIONS_PER_HOLE_CAP, 15);

const presented = presentQuestion(bank.questions[3], () => 0.99);
const fifty = applyFifty(presented, () => 0.1);
assert.ok(fifty);
assert.equal(fifty.hidden.length, 2);
assert.ok(!fifty.hidden.includes(presented.answer));

round.holes[0].shots.p1 = 10;
round.holes[0].correct.p1 = 4;
round.holes[0].shots.p2 = 12;
round.holes[0].correct.p2 = 2;
const decision = decideChampion(round);
assert.equal(decision.winners.length, 1);
assert.equal(decision.winners[0].player.id, "p1");

const positions = new Set(bank.questions.slice(0, 80).map((q) => q.answer));
assert.ok(positions.size > 1, "stored answers are not all in one slot");

console.log("engine tests passed");
console.log(`bank ${bank.total} adult ${bank.byLevel.adult} teen ${bank.byLevel.teen}`);

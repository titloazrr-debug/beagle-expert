import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const logicFile = new URL("../src/lib/gps-quiz.ts", import.meta.url);
const { outputText } = ts.transpileModule(readFileSync(logicFile, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const { buildGpsResult, WEENECT_COST } = await import(
  "data:text/javascript;base64," + Buffer.from(outputText).toString("base64")
);
const quiz = JSON.parse(readFileSync(new URL("../content/quizzes/collier-gps.json", import.meta.url), "utf8"));
const fixtures = [
  ["Promenade urbaine, chien sécurisé", { fugue: "f4", terrain: "t3", rappel: "r3" }, "optional", null],
  ["Chien en longe en forêt", { fugue: "f4", terrain: "t1", rappel: "r1" }, "optional", null],
  ["Faible exposition, souhaite anticiper", { fugue: "f3", terrain: "t3", rappel: "r3" }, "optional", null],
  ["Chien libre en terrain ouvert, rappel difficile", { fugue: "f3", terrain: "t3", rappel: "r1", autonomie: "courante" }, "useful", "xs"],
  ["Chien fugueur, balade courante", { fugue: "f1", terrain: "t2", rappel: "r1", autonomie: "courante" }, "useful", "xs"],
  ["Chien fugueur, sorties sans recharge", { fugue: "f2", terrain: "t1", rappel: "r2", autonomie: "longue" }, "useful", "xt"],
];

for (const [label, answers, verdict, model] of fixtures) {
  for (const [question, answer] of Object.entries(answers)) {
    assert.ok(quiz.questions.find((q) => q.id === question)?.options.some((o) => o.id === answer), label);
  }
  const result = buildGpsResult(answers);
  assert.equal(result.verdict, verdict, label);
  assert.equal(result.model, model, label);
  assert.ok(result.reason.length > 20, label);
}
assert.equal((WEENECT_COST.xs.device + WEENECT_COST.annual).toFixed(2), "134.99");
assert.equal((WEENECT_COST.xt.device + WEENECT_COST.annual).toFixed(2), "139.99");
console.log("GPS : 6 parcours et 2 totaux sur 12 mois vérifiés.");

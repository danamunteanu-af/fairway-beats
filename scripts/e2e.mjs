import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
import { mkdirSync } from "node:fs";

const bank = JSON.parse(readFileSync(new URL("../public/questions.json", import.meta.url), "utf8"));
const shotsDir = "/tmp/fairway-shots";
mkdirSync(shotsDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: "/usr/local/bin/google-chrome",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  serviceWorkers: "allow",
});
const page = await context.newPage();
const errors = [];
page.on("pageerror", (err) => errors.push(String(err)));

async function shot(name) {
  await page.screenshot({ path: `${shotsDir}/${name}.png`, fullPage: true });
}

await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
await page.waitForSelector("[data-screen='home']");
await page.getByText("Saved on this phone").waitFor({ timeout: 15000 });
await shot("01-home");

await page.getByRole("button", { name: "Start a round" }).click();
await shot("02-setup");
await page.getByRole("button", { name: "18 holes" }).click();
await page.getByRole("button", { name: "9 holes" }).click();
await page.getByRole("button", { name: "To the first tee" }).click();
await page.waitForSelector("[data-screen='hole']");
await shot("03-hole");
await page.getByRole("button", { name: "We're on the tee" }).click();

async function answerCurrent(wantCorrect) {
  const text = (await page.locator(".q-text").innerText()).trim();
  const q = bank.questions.find((item) => item.q.en.trim() === text || item.q.pt.trim() === text);
  if (!q) throw new Error(`missing question: ${text}`);
  const visible = (await page.locator(".option").allInnerTexts()).map((s) => s.trim());
  const correct = q.options[q.answer].en.trim();
  const label = wantCorrect ? correct : visible.find((s) => s !== correct);
  if (!label) throw new Error(`no visible choice for ${text}`);
  await page.getByRole("button", { name: label, exact: true }).click();
}

await page.getByRole("button", { name: "Dana · Shot" }).click();
await page.waitForSelector("[data-screen='question']");
await shot("04-question");
const optionsBefore = await page.locator(".option").count();
if (optionsBefore !== 4) throw new Error(`expected 4 options, got ${optionsBefore}`);
await page.getByRole("button", { name: "50/50" }).click();
await page.getByRole("button", { name: "Yes" }).click();
await page.waitForFunction(() => document.querySelectorAll(".option").length === 2);
await answerCurrent(false);
await page.waitForSelector("[data-screen='result']");
await shot("05-result");
await page.getByRole("button", { name: "Next" }).click();

await page.getByRole("button", { name: "Charisse · Shot" }).click();
await page.waitForSelector(".q-text");
await page.getByRole("button", { name: "Skip" }).click();
await page.getByRole("button", { name: "Yes" }).click();
await page.waitForSelector("[data-screen='hole']");

await page.getByRole("button", { name: "Dana · Shot" }).click();
await page.waitForSelector(".q-text");
await page.getByRole("button", { name: "Steal" }).click();
await page.getByRole("button", { name: "Yes" }).click();
await page.waitForSelector(".q-text");
await answerCurrent(true);
await page.getByRole("button", { name: "Next" }).click();

await page.getByRole("button", { name: "PT", exact: true }).click();
await page.waitForSelector("text=Buraco");
await page.getByRole("button", { name: "EN", exact: true }).click();

await page.getByRole("button", { name: "Finish hole" }).click();
await shot("06-hole-summary");
await page.getByRole("button", { name: "Next hole" }).click();
await page.getByRole("button", { name: "End round" }).click();
await page.getByRole("button", { name: "End it" }).click();
await page.waitForSelector("[data-screen='champion']");
await shot("07-champion");
await page.getByRole("button", { name: "Scorecard" }).click();
await shot("08-scorecard");
await page.getByRole("button", { name: "Fairway Beats" }).click();
await page.getByRole("button", { name: "Let's learn this" }).click();
await page.waitForSelector("[data-screen='learn']");
await shot("09-learn");
await page.getByRole("button", { name: "Mark learned" }).click();
await page.getByRole("button", { name: "Fairway Beats" }).click();
await page.getByRole("button", { name: "History & season" }).click();
await shot("10-history");

await context.setOffline(true);
await page.reload({ waitUntil: "domcontentloaded" });
await page.waitForSelector("[data-screen='home']", { timeout: 10000 });
await page.getByRole("button", { name: "Start a round" }).waitFor();
await shot("11-offline-home");

const raw = await page.evaluate(() => localStorage.getItem("fb-history"));
const history = JSON.parse(raw);
if (!history?.length) throw new Error("history was not saved");
const learn = JSON.parse(await page.evaluate(() => localStorage.getItem("fb-learn")));
if (!learn?.length) throw new Error("learn list empty");
if (!learn.some((item) => item.learned)) throw new Error("learned flag missing");

if (errors.length) throw new Error(errors.join("\n"));
console.log("e2e passed", { history: history.length, learn: learn.length, jokers: history[0].players.map((p) => p.jokersLeft) });
await browser.close();

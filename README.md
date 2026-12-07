# Fairway Beats

Offline quiz for two players on the golf course. Made for Dana and Charisse at Palheiro Golf, Funchal.

Open `public/index.html` through a local server (a service worker needs http or https):

```bash
npm start
```

Then open the page on a phone, wait until it says the app is saved, and add it to the home screen. After that it plays with no signal.

A full round stores strokes, brain-adjusted scores, jokers, the learn list and round history in `localStorage` on that phone.

## Question bank

```bash
npm test
```

`npm test` checks the bank and the scoring rules. Rebuild the bank with `npm run build`.

## Course notes

Pars come from the DataGolf Palheiro scorecard and the 2015 Portugal Golf scorecard, which agree. Distances do not agree across tees and years, so the app does not show metres. The club guide does not publish hole names. Descriptions are short paraphrases of the [Palheiro hole-by-hole guide](https://www.palheironatureestate.com/palheiro-golf/the-golf-course/hole-by-hole-guide.html). The guide’s sentence on hole 6 that mentions “the eighth tee” is left out because it looks like a website mix-up. Designer Cabell B. Robinson, opened 1993, par 72: [2026 factsheet](https://www.palheironatureestate.com/images/PDFs/FactSheets/Fact_Sheet_-_Palheiro_Golf_-_2026_-_EN.pdf).

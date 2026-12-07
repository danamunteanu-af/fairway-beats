export function parseRows(text, defaultLevel) {
  const rows = [];
  const lines = text.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.startsWith("#")) continue;
    const p = line.split("|").map((s) => s.trim());
    if (p.length !== 13 && p.length !== 14) {
      throw new Error(`Line ${i + 1} has ${p.length} fields: ${line.slice(0, 90)}`);
    }
    const [level, category, qen, qpt, aen, apt, w1, w1p, w2, w2p, w3, w3p, hen, hpt] =
      p.length === 14 ? p : [defaultLevel, ...p];
    rows.push({
      level,
      category,
      q: { en: qen, pt: qpt },
      options: [
        { en: aen, pt: apt },
        { en: w1, pt: w1p },
        { en: w2, pt: w2p },
        { en: w3, pt: w3p },
      ],
      answer: 0,
      hint: { en: hen, pt: hpt || hen },
    });
  }
  return rows;
}

export function item(level, category, qen, qpt, aen, apt, wrongs, hen, hpt) {
  if (wrongs.length !== 3) throw new Error(`Need 3 wrong answers for: ${qen}`);
  return {
    level,
    category,
    q: { en: qen, pt: qpt },
    options: [{ en: aen, pt: apt }, ...wrongs.map(([en, pt]) => ({ en, pt }))],
    answer: 0,
    hint: { en: hen, pt: hpt },
  };
}

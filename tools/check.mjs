// Checks lesson files for problems. Run from the chinaci folder: node tools/check.mjs
import fs from "fs"; import vm from "vm";
const files = ["data.js", ...fs.readdirSync(".").filter(f => /^data-\d+-\d+\.js$/.test(f)).sort()];
const ctx = {}; vm.createContext(ctx);
vm.runInContext(files.map(f => fs.readFileSync(f, "utf8")).join("\n") + ";this.LEVELS=LEVELS;", ctx);
const L = ctx.LEVELS.slice().sort((a, b) => a.id - b.id);
const issues = []; const warn = (lvl, msg) => issues.push(`L${lvl}: ${msg}`);
const TONES = /[̄́̌̀]/;
const syl = py => (py.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/r\b/g, "").match(/[aeiouv]+/g) || []).length;
const han = hz => (hz.match(/\p{Script=Han}/gu) || []).length;
const sylText = py => py.split(/[\s'’—\-]+/).filter(Boolean).reduce((n, w) => n + syl(w.replace(/[^\p{L}\p{M}]/gu, "")), 0);
const pairCheck = (lvl, py, hz, what) => { const a = sylText(py), b = han(hz.replace("他/她", "他")); if (a !== b) warn(lvl, `${what}: syllables ${a} vs characters ${b} — "${py}" / ${hz}`); };
const seenHz = {}; let words = 0, grams = 0;
L.forEach((lv, i) => {
  if (lv.id !== i + 1) warn(lv.id, `level id out of order (expected ${i + 1})`);
  if (lv.words.length < 15) warn(lv.id, `only ${lv.words.length} words`);
  if (lv.grammar.length !== 3 && lv.id > 7) warn(lv.id, `${lv.grammar.length} grammar points`);
  lv.words.forEach(w => {
    words++;
    if (w.length !== 6 || w.some(x => typeof x !== "string" || !x.trim())) return warn(lv.id, `bad word entry ${JSON.stringify(w)}`);
    const [py, hz, en, exPy, exHz] = w;
    if (seenHz[hz]) warn(lv.id, `duplicate word ${hz} ${py} (also in L${seenHz[hz]})`); else seenHz[hz] = lv.id;
    if (/\d/.test(py)) warn(lv.id, `tone number in ${py}`);
    const re = new RegExp("(^|[^\\p{L}\\p{M}'])(" + py.normalize("NFC").replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![\\p{L}\\p{M}])", "iu");
    if (!re.test(exPy.normalize("NFC"))) warn(lv.id, `gap: "${py}" not found in "${exPy}"`);
    if (!exHz.includes(hz.split("/")[0])) warn(lv.id, `example characters don't contain ${hz}: ${exHz}`);
    pairCheck(lv.id, py, hz, "word"); pairCheck(lv.id, exPy, exHz, "example");
  });
  lv.grammar.forEach(g => {
    grams++;
    if (!g.title || !g.pattern || !g.explain) warn(lv.id, `grammar missing text: ${g.title}`);
    if (!g.examples || g.examples.length < 3) warn(lv.id, `grammar "${g.title}" has < 3 examples`);
    (g.examples || []).forEach(e => pairCheck(lv.id, e[0], e[1], `grammar ex (${g.title})`));
    (g.builds || []).forEach(b => {
      const all = [...b.tiles, ...(b.extra || [])];
      if (new Set(all.map(t => t.toLowerCase())).size !== all.length) warn(lv.id, `build tiles not unique: ${all.join("|")}`);
      if (b.tiles.some(t => /[.,!?;。，！？]/.test(t))) warn(lv.id, `punctuation in tiles: ${b.tiles.join("|")}`);
      pairCheck(lv.id, b.tiles.join(" "), b.hz, `build (${g.title})`);
    });
    if (!g.builds || !g.builds.length) warn(lv.id, `grammar "${g.title}" has no build`);
  });
});
console.log(`${L.length} levels · ${words} words · ${grams} grammar points · ${issues.length} issues`);
issues.forEach(x => console.log(" - " + x));

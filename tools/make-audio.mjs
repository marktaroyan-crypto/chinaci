// Records every Chinese word/sentence in data.js with the Mac's "Tingting" voice.
// Run from the chinaci folder:  node tools/make-audio.mjs
import fs from "fs"; import vm from "vm"; import crypto from "crypto"; import { spawnSync } from "child_process";
const ctx = {}; vm.createContext(ctx);
const files = ["data.js", ...fs.readdirSync(".").filter(f => /^data-\d+-\d+\.js$/.test(f)).sort()];
vm.runInContext(files.map(f => fs.readFileSync(f, "utf8")).join("\n") + ";this.LEVELS=LEVELS;", ctx);
const texts = new Set(["你好，我叫马克。", "你好"]);
for (const L of ctx.LEVELS) {
  for (const w of L.words) { texts.add(w[1].split("/")[0]); texts.add(w[4]); }
  for (const g of L.grammar) { g.examples.forEach(e => texts.add(e[1])); g.builds.forEach(b => texts.add(b.hz)); }
}
fs.mkdirSync("audio", { recursive: true });
const map = {}; let made = 0;
for (const t of texts) {
  const name = crypto.createHash("sha1").update(t).digest("hex").slice(0, 12);
  map[t] = name;
  const out = `audio/${name}.m4a`;
  if (fs.existsSync(out)) continue;
  spawnSync("say", ["-v", "Tingting", "-r", "150", "-o", "/tmp/chinaci-say.aiff", t]);
  spawnSync("afconvert", ["/tmp/chinaci-say.aiff", out, "-f", "m4af", "-d", "aac", "-b", "48000"]);
  made++;
}
fs.writeFileSync("audio/index.js", "const AUDIO = " + JSON.stringify(map) + ";\n");
console.log(`${texts.size} clips (${made} new)`);

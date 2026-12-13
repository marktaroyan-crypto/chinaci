/* CHINACI — app logic */
"use strict";

// ---------- setup ----------
const STORE = "chinaci_v1";
const INTERVALS = [0, 1, 3, 7, 14, 30, 60, 120]; // days until next review, by strength box
const TONES = ["̄", "́", "̌", "̀"];
const $app = document.getElementById("app");

LEVELS.sort((a, b) => a.id - b.id);
const WORDS = [], WMAP = {};
LEVELS.forEach(L => {
  L.words = L.words.map((a, i) => {
    const w = { id: L.id + "-" + i, level: L.id, py: a[0].normalize("NFC"), hz: a[1], en: a[2], exPy: a[3].normalize("NFC"), exHz: a[4], exEn: a[5] };
    WORDS.push(w); WMAP[w.id] = w; return w;
  });
  L.grammar.forEach((g, i) => { g.id = L.id + "-g" + i; g.level = L.id; });
});

// ---------- state ----------
function defaultState() {
  return { words: {}, grammar: {}, passed: {}, settings: { newPerDay: 12, slow: true, mute: false }, daily: { day: 0, newCount: 0 }, stats: { answered: 0, correct: 0 } };
}
function load() {
  try { const s = JSON.parse(localStorage.getItem(STORE)); if (s) { const d = defaultState(); return Object.assign(d, s, { settings: Object.assign(d.settings, s.settings) }); } } catch (e) {}
  return defaultState();
}
let S = load();
function save() { localStorage.setItem(STORE, JSON.stringify(S)); }
function today() { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
function resetDaily() { if (S.daily.day !== today()) S.daily = { day: today(), newCount: 0 }; }

// ---------- helpers ----------
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const norm = s => s.toLowerCase().replace(/[^\p{L}\p{M}\p{N} ]/gu, "").trim();
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function currentLevel() { return LEVELS.find(L => !S.passed[L.id]) || null; }
function unlocked(L) { return L.id === 1 || S.passed[L.id - 1]; }
function learnedIn(L) { return L.words.filter(w => S.words[w.id]).length; }
function learnedTotal() { return Object.keys(S.words).length; }
function levelReady(L) { return L.words.every(w => S.words[w.id]) && L.grammar.every(g => S.grammar[g.id]); }
function dueWords() { const t = today(); return WORDS.filter(w => S.words[w.id] && S.words[w.id].due <= t).sort((a, b) => S.words[a.id].due - S.words[b.id].due); }

// ---------- audio ----------
let zhVoice = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices();
  zhVoice = vs.find(v => /zh[-_]CN/i.test(v.lang) && /ting|li-mu|yu-shu|tian/i.test(v.name)) || vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang)) || null;
}
if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
// Recorded clips (audio/) play reliably on iPhone; the phone's own voice is only a fallback.
const player = new Audio();
player.preload = "auto";
function speak(text) {
  if (!text || S.settings.mute) return;
  const key = text.split("/")[0];
  const file = typeof AUDIO !== "undefined" && AUDIO[key];
  if (file) {
    try { player.pause(); } catch (e) {}
    player.src = "audio/" + file + ".m4a";
    player.playbackRate = S.settings.slow ? 0.8 : 1;
    const p = player.play(); if (p && p.catch) p.catch(() => {});
    return;
  }
  if (!("speechSynthesis" in window)) return;
  if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(key);
  u.lang = "zh-CN"; if (zhVoice) u.voice = zhVoice;
  u.rate = S.settings.slow ? 0.7 : 0.95;
  window._utt = u; // keep a reference so iPhone doesn't drop it
  speechSynthesis.speak(u);
}

// ---------- tones & gaps ----------
function toneVariants(py) {
  const chars = [...py.normalize("NFD")], out = new Set();
  chars.forEach((c, i) => {
    if (!TONES.includes(c)) return;
    TONES.forEach(t => { if (t !== c) { const c2 = chars.slice(); c2[i] = t; out.add(c2.join("").normalize("NFC")); } });
  });
  out.delete(py);
  return [...out];
}
function gapOf(w) {
  const re = new RegExp("(^|[^\\p{L}\\p{M}'])(" + escRe(w.py) + ")(?![\\p{L}\\p{M}])", "iu");
  const m = w.exPy.match(re);
  if (!m) return null;
  const i = m.index + m[1].length;
  return w.exPy.slice(0, i) + '<span class="blank">　?　</span>' + w.exPy.slice(i + m[2].length);
}

// ---------- questions ----------
function distractors(w, key, n = 3) {
  const seen = new Set([norm(w[key])]), out = [];
  const near = WORDS.filter(x => x.id !== w.id && (x.level === w.level || S.words[x.id]));
  for (const pool of [shuffle(near), shuffle(WORDS)]) for (const x of pool) {
    if (out.length >= n) return out;
    const v = norm(x[key]); if (seen.has(v)) continue; seen.add(v); out.push(x[key]);
  }
  return out;
}
const mkOpts = (right, wrongs) => shuffle([{ t: right, ok: true }, ...wrongs.map(t => ({ t, ok: false }))]);
function canDo(w, type) { if (type === "tone") return toneVariants(w.py).length >= 3; if (type === "gap") return !!gapOf(w); return true; }
function makeQ(w, type) {
  switch (type) {
    case "py2en": return { type, w, label: "What does this mean?", opts: mkOpts(w.en, distractors(w, "en")) };
    case "en2py": return { type, w, label: "How do you say this?", opts: mkOpts(w.py, distractors(w, "py")) };
    case "listen": return { type, w, label: "Listen — which word is it?", opts: mkOpts(w.py, distractors(w, "py")) };
    case "tone": return { type, w, label: "Pick the correct tones", opts: mkOpts(w.py, shuffle(toneVariants(w.py)).slice(0, 3)) };
    case "gap": return { type, w, label: "Fill in the gap", gap: gapOf(w), opts: mkOpts(w.py, distractors(w, "py")) };
  }
}
function qFor(w, types) { const ok = types.filter(t => canDo(w, t) && !(S.settings.mute && t === "listen")); return makeQ(w, pick(ok.length ? ok : ["py2en"])); }
const ALL_TYPES = ["py2en", "en2py", "listen", "tone", "gap"];

// ---------- session building ----------
function plan(extra) {
  resetDaily();
  const L = currentLevel();
  const due = dueWords().slice(0, 40);
  const allowance = extra ? 5 : Math.max(0, S.settings.newPerDay - S.daily.newCount);
  const fresh = L ? L.words.filter(w => !S.words[w.id]).slice(0, allowance) : [];
  let grams = [];
  if (L) {
    const after = learnedIn(L) + fresh.length, N = L.words.length, G = L.grammar.length;
    grams = L.grammar.filter((g, i) => !S.grammar[g.id] && after >= Math.ceil((i + 1) * N / G));
  }
  const leftInLevel = L ? L.words.filter(w => !S.words[w.id]).length : 0;
  return { L, due, fresh, grams, leftInLevel, ready: L && levelReady(L) };
}

let sess = null;
function startSession(extra) {
  const p = plan(extra), steps = [];
  if (p.due.length) {
    steps.push({ t: "section", title: "Review", sub: `${p.due.length} word${p.due.length > 1 ? "s" : ""} to refresh before you forget them` });
    shuffle(p.due).forEach(w => steps.push({ t: "q", mode: "review", q: qFor(w, ALL_TYPES) }));
  }
  if (p.fresh.length) {
    steps.push({ t: "section", title: "New words", sub: `${p.fresh.length} new words · ${p.L.title}` });
    for (let i = 0; i < p.fresh.length; i += 4) {
      const chunk = p.fresh.slice(i, i + 4);
      chunk.forEach(w => steps.push({ t: "learn", w }));
      shuffle(chunk).forEach(w => steps.push({ t: "q", mode: "new", q: qFor(w, ["py2en", "listen"]) }));
    }
  }
  p.grams.forEach(g => { steps.push({ t: "glesson", g }); g.builds.forEach(b => steps.push({ t: "gbuild", g, b, mode: "grammar" })); });
  if (p.fresh.length) {
    steps.push({ t: "section", title: "Final check", sub: "One more round on today's new words" });
    shuffle(p.fresh).forEach(w => steps.push({ t: "q", mode: "final", q: qFor(w, ["en2py", "tone", "gap"]) }));
  }
  if (!steps.length) return render();
  sess = { kind: "daily", steps, i: 0, correct: 0, total: 0, fresh: p.fresh.length, reviewed: p.due.length, grams: p.grams.length };
  renderStep();
}
function startTest() {
  const L = currentLevel(); if (!L) return;
  const steps = [{ t: "section", title: `Level ${L.id} test`, sub: "Score 80% or more to unlock the next level. No hints — you've got this." }];
  shuffle(L.words).slice(0, 14).forEach(w => steps.push({ t: "q", mode: "test", q: qFor(w, ALL_TYPES) }));
  shuffle(L.grammar).slice(0, 2).forEach(g => steps.push({ t: "gbuild", g, b: g.builds[0], mode: "test" }));
  sess = { kind: "test", level: L.id, steps, i: 0, correct: 0, total: 0 };
  renderStep();
}
function startPractice() {
  const pool = WORDS.filter(w => S.words[w.id]);
  if (!pool.length) return;
  const steps = [{ t: "section", title: "Extra practice", sub: "Random words you already know. This doesn't change your schedule." }];
  shuffle(pool).slice(0, 15).forEach(w => steps.push({ t: "q", mode: "practice", q: qFor(w, ALL_TYPES) }));
  sess = { kind: "practice", steps, i: 0, correct: 0, total: 0 };
  renderStep();
}

// ---------- learning effects ----------
function introduce(w) {
  if (S.words[w.id]) return;
  resetDaily();
  S.words[w.id] = { box: 1, due: today() + 1, r: 0, x: 0 };
  S.daily.newCount++; save();
}
function grade(w, ok) {
  const r = S.words[w.id]; if (!r) return;
  if (ok) { r.box = Math.min(r.box + 1, 7); r.due = today() + INTERVALS[r.box]; r.r++; }
  else { r.box = 1; r.due = today() + 1; r.x++; }
}
function record(ok, st) {
  sess.total++; if (ok) sess.correct++;
  S.stats.answered++; if (ok) S.stats.correct++;
  if (st.t === "q" && st.mode === "review" && !st.retry) grade(st.q.w, ok);
  if (st.t === "q" && st.mode !== "review" && st.mode !== "test" && st.mode !== "practice" && !ok) { const r = S.words[st.q.w.id]; if (r) r.x++; }
  if (!ok && !st.retry && st.mode !== "test" && st.mode !== "practice") {
    const again = st.t === "q" ? { t: "q", mode: st.mode, retry: true, q: qFor(st.q.w, ALL_TYPES) } : { t: "gbuild", g: st.g, b: st.b, mode: st.mode, retry: true };
    sess.steps.splice(Math.min(sess.i + 3, sess.steps.length), 0, again);
  }
  save();
}

// ---------- rendering: shell ----------
let tab = "home";
function render() {
  sess = null;
  const body = tab === "home" ? homeView() : tab === "words" ? wordsView() : settingsView();
  $app.innerHTML = `<div class="page">${body}</div>
  <nav class="tabbar">
    ${navBtn("home", "⌂", "Home")}${navBtn("words", "≣", "Words")}${navBtn("settings", "⚙", "Settings")}
  </nav>`;
  window.scrollTo(0, 0);
}
const navBtn = (id, ic, label) => `<button class="${tab === id ? "on" : ""}" onclick="go('${id}')"><span>${ic}</span>${label}</button>`;
function go(t) { tab = t; render(); }

// ---------- home ----------
function homeView() {
  const p = plan(false), L = p.L;
  const acc = S.stats.answered ? Math.round(100 * S.stats.correct / S.stats.answered) + "%" : "—";
  let hero;
  if (!L) {
    hero = `<div class="hero"><div class="hero-k">All levels complete</div><h2>太好了! Tài hǎo le!</h2><p>You finished every level. New levels coming soon.</p>
      ${p.due.length ? `<button class="btn primary" onclick="startSession()">Review ${p.due.length} words</button>` : `<button class="btn primary" onclick="startPractice()">Extra practice</button>`}</div>`;
  } else if (p.due.length || p.fresh.length || p.grams.length) {
    const bits = [];
    if (p.due.length) bits.push(`<b>${p.due.length}</b> review`);
    if (p.fresh.length) bits.push(`<b>${p.fresh.length}</b> new words`);
    if (p.grams.length) bits.push(`<b>${p.grams.length}</b> grammar`);
    hero = `<div class="hero"><div class="hero-k">Today's session</div><h2>${bits.join(" · ")}</h2>
      <p>About ${Math.max(5, Math.round(p.due.length * 0.25 + p.fresh.length * 1 + p.grams.length * 2))} minutes</p>
      <button class="btn primary" onclick="startSession()">Start</button></div>`;
  } else if (p.ready) {
    hero = `<div class="hero gold"><div class="hero-k">Level ${L.id} complete</div><h2>Level test ready</h2>
      <p>Pass with 80% to unlock Level ${L.id + 1 <= LEVELS.length ? L.id + 1 : "—"}.</p>
      <button class="btn primary" onclick="startTest()">Take the test</button></div>`;
  } else {
    hero = `<div class="hero done"><div class="hero-k">Today</div><h2>All done for today ✓</h2>
      <p>You learned ${S.daily.newCount} new words today. Come back tomorrow — your reviews will be waiting.</p>
      <div class="row">${learnedTotal() ? `<button class="btn" onclick="startPractice()">Extra practice</button>` : ""}
      ${p.leftInLevel ? `<button class="btn" onclick="startSession(true)">5 more words</button>` : ""}</div></div>`;
  }
  const curIdx = L ? LEVELS.indexOf(L) : LEVELS.length;
  const shown = showAllLevels ? LEVELS : LEVELS.slice(curIdx, curIdx + 4);
  const donePassed = LEVELS.slice(0, curIdx).length;
  const path = (showAllLevels || !donePassed ? "" : `<button class="lvl-fold" onclick="toggleLevels()">✓ Levels 1–${donePassed} passed</button>`) + shown.map(Lv => {
    const passed = S.passed[Lv.id], open = unlocked(Lv), n = learnedIn(Lv), pct = Math.round(100 * n / Lv.words.length);
    const cls = passed ? "passed" : open ? "current" : "locked";
    const right = passed ? `<span class="badge ok">✓</span>` : open ? `<span class="pct">${pct}%</span>` : `<span class="badge">🔒</span>`;
    return `<div class="lvl ${cls}"><div class="lvl-ic">${Lv.icon}</div><div class="lvl-main"><div class="lvl-t">Level ${Lv.id} · ${Lv.title}</div><div class="lvl-s">${Lv.sub}</div>
      ${open && !passed ? `<div class="bar"><i style="width:${pct}%"></i></div>` : ""}</div>${right}</div>`;
  }).join("");
  return `<header class="top"><div class="logo">CHINACI</div><div class="logo-sub">${L ? `Level ${L.id} · ${L.title}` : "All levels complete"}</div></header>
    ${hero}
    <div class="stats"><div><b>${learnedTotal()}</b><span>words learned</span></div><div><b>${Object.keys(S.passed).length}/${LEVELS.length}</b><span>levels passed</span></div><div><b>${acc}</b><span>accuracy</span></div></div>
    <h3 class="sec">Your path <small>${Object.keys(S.passed).length} of ${LEVELS.length} levels</small></h3><div class="path">${path}
    ${LEVELS.length > 4 ? `<button class="lvl-fold" onclick="toggleLevels()">${showAllLevels ? "Show less" : `Show all ${LEVELS.length} levels`}</button>` : ""}</div>`;
}

let showAllLevels = false;
function toggleLevels() { showAllLevels = !showAllLevels; render(); }

// ---------- words list ----------
function wordsView() {
  const parts = LEVELS.filter(unlocked).map(L => {
    const rows = L.words.map(w => {
      const r = S.words[w.id];
      const dots = r ? `<span class="dots">${"●".repeat(Math.min(r.box, 7))}<em>${"●".repeat(7 - Math.min(r.box, 7))}</em></span>` : `<span class="dots new">not yet</span>`;
      return `<div class="wrow ${r ? "" : "dim"}" onclick="speak('${w.hz}')"><div><div class="wpy">${w.py}</div><div class="whz">${w.hz}</div></div><div class="wen">${w.en}${dots}</div></div>`;
    }).join("");
    return `<h3 class="sec">${L.icon} Level ${L.id} · ${L.title} <small>${learnedIn(L)}/${L.words.length}</small></h3><div class="card list">${rows}</div>`;
  }).join("");
  return `<header class="top"><div class="logo">Words</div><div class="logo-sub">Tap any word to hear it · dots = how strong it is in your memory</div></header>${parts}`;
}

// ---------- settings ----------
function settingsView() {
  const voiceOk = typeof AUDIO !== "undefined";
  return `<header class="top"><div class="logo">Settings</div></header>
  <div class="card set">
    <div class="set-row"><div><b>New words per day</b><span>Between 10 and 15</span></div>
      <div class="stepper"><button onclick="setNew(-1)">−</button><b>${S.settings.newPerDay}</b><button onclick="setNew(1)">+</button></div></div>
    <div class="set-row"><div><b>Sound</b><span>Off = no listening questions, all written</span></div>
      <div class="seg"><button class="${!S.settings.mute ? "on" : ""}" onclick="setMute(false)">On</button><button class="${S.settings.mute ? "on" : ""}" onclick="setMute(true)">Off</button></div></div>
    <div class="set-row"><div><b>Voice speed</b><span>Slow is better for beginners</span></div>
      <div class="seg"><button class="${S.settings.slow ? "on" : ""}" onclick="setSlow(true)">Slow</button><button class="${!S.settings.slow ? "on" : ""}" onclick="setSlow(false)">Normal</button></div></div>
    <div class="set-row"><div><b>Test the voice</b><span>${voiceOk ? "Recorded audio ready ✓ (works offline)" : "Audio files missing"}</span></div>
      <button class="btn small" onclick="speak('你好，我叫马克。')">🔊 Play</button></div>
  </div>
  <div class="card tip"><b>No sound?</b> Turn the volume up with the side buttons. If it is still silent, flip the silent switch / Action button off and try again.</div>
  <div class="card tip"><b>How CHINACI works</b><br>Every word has a memory strength (the dots on the Words screen). Get it right and it comes back later and later — 1 day, 3 days, a week, a month. Get it wrong and it comes back tomorrow. Just press Start once a day and the app handles the rest.</div>
  <div class="card set">
    <div class="set-row col"><div><b>Backup &amp; restore</b><span>Copy this code to keep your progress safe or move it to another link / phone.</span></div>
      <button class="btn small" onclick="makeBackup()">Create backup code</button></div>
    <div id="backup-box"></div>
    <div class="set-row col"><div><b>Restore</b><span>Paste a backup code here, then tap Restore.</span></div>
      <textarea id="restore-in" class="code" placeholder="CHINACI1:..."></textarea>
      <button class="btn small" onclick="restoreBackup()">Restore</button></div>
  </div>
  <div class="card set"><div class="set-row"><div><b>Reset all progress</b><span>Start from zero. Cannot be undone.</span></div><button class="btn small danger" onclick="resetAll()">Reset</button></div></div>`;
}
function setNew(d) { S.settings.newPerDay = Math.min(15, Math.max(10, S.settings.newPerDay + d)); save(); render(); }
function makeBackup() {
  const code = "CHINACI1:" + btoa(unescape(encodeURIComponent(JSON.stringify(S))));
  document.getElementById("backup-box").innerHTML = `<textarea id="backup-out" class="code" readonly>${code}</textarea>
    <button class="btn small" onclick="copyBackup()">Copy code</button>`;
  copyBackup();
}
function copyBackup() {
  const t = document.getElementById("backup-out"); if (!t) return;
  t.focus(); t.select(); t.setSelectionRange(0, t.value.length);
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (e) {}
  if (!ok && navigator.clipboard) navigator.clipboard.writeText(t.value).then(() => toast("Backup code copied ✓"), () => {});
  toast(ok ? "Backup code copied ✓" : "Select the code and copy it");
}
function restoreBackup() {
  const raw = (document.getElementById("restore-in").value || "").trim();
  try {
    if (!raw.startsWith("CHINACI1:")) throw 0;
    const data = JSON.parse(decodeURIComponent(escape(atob(raw.slice(9)))));
    if (!data || typeof data.words !== "object") throw 0;
    const n = Object.keys(data.words).length;
    if (!confirm(`Replace the progress on this phone with the backup (${n} words learned)?`)) return;
    const d = defaultState();
    S = Object.assign(d, data, { settings: Object.assign(d.settings, data.settings) }); save();
    tab = "home"; render(); toast("Progress restored ✓");
  } catch (e) { alert("That doesn't look like a CHINACI backup code. Copy the whole code and try again."); }
}
function setMute(v) { S.settings.mute = v; save(); render(); if (!v) speak("你好"); }
function toggleMute() {
  S.settings.mute = !S.settings.mute; save();
  const st = cur();
  if (st.t === "q" && st.done) renderQ(st, st.chosen);
  else if (st.t === "gbuild" && st.done) renderBuild(st, st.result);
  else renderStep();
  toast(S.settings.mute ? "Sound off — questions are written only" : "Sound on");
}
function cantListen() { S.settings.mute = true; save(); renderStep(); toast("Sound off — tap 🔇 at the top to turn it back on"); }
function toast(msg) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => t.classList.add("bye"), 2200); setTimeout(() => t.remove(), 2700);
}
function setSlow(v) { S.settings.slow = v; save(); render(); speak("你好"); }
function resetAll() { if (confirm("Delete ALL progress and start again?") && confirm("Are you sure? This cannot be undone.")) { S = defaultState(); save(); tab = "home"; render(); } }

// ---------- rendering: session ----------
function cur() { return sess.steps[sess.i]; }
function shell(inner, footer = "") {
  const pct = Math.round(100 * sess.i / sess.steps.length);
  $app.innerHTML = `<div class="sess">
    <div class="sess-top"><button class="x" onclick="quit()">✕</button><div class="bar big"><i style="width:${pct}%"></i></div><button class="mute ${S.settings.mute ? "off" : ""}" onclick="toggleMute()" aria-label="Sound on/off">${S.settings.mute ? "🔇" : "🔊"}</button></div>
    <div class="sess-body">${inner}</div>${footer}</div>`;
  window.scrollTo(0, 0);
}
function quit() { if (confirm("Leave this session? Everything you've done so far is saved.")) { save(); render(); } }
function next() { sess.i++; if (sess.i >= sess.steps.length) return finish(); renderStep(); }
const hzLine = hz => `<div class="hz">${hz}</div>`;
const sayBtn = (hz, big) => S.settings.mute ? "" : `<button class="say ${big ? "big" : ""}" onclick="speak('${hz}')">🔊</button>`;

function renderStep() {
  const st = cur();
  if (st.t === "section") {
    shell(`<div class="section-card"><div class="sec-k">${sess.kind === "test" ? "Level test" : sess.kind === "practice" ? "Practice" : "Next up"}</div><h2>${st.title}</h2><p>${st.sub}</p></div>`,
      `<div class="foot"><button class="btn primary" onclick="next()">Continue</button></div>`);
  } else if (st.t === "learn") {
    const w = st.w; introduce(w);
    shell(`<div class="chip">New word</div>
      <div class="card word"><div class="big-py">${w.py}</div>${hzLine(w.hz)}<div class="en">${w.en}</div>${sayBtn(w.hz, true)}</div>
      <div class="card ex"><div class="ex-k">Example</div><div class="ex-py">${w.exPy} ${sayBtn(w.exHz)}</div>${hzLine(w.exHz)}<div class="ex-en">${w.exEn}</div></div>`,
      `<div class="foot"><button class="btn primary" onclick="next()">Got it</button></div>`);
    speak(w.hz);
  } else if (st.t === "q") {
    renderQ(st);
  } else if (st.t === "glesson") {
    const g = st.g; S.grammar[g.id] = true; save();
    shell(`<div class="chip gram">Grammar</div><h2 class="g-title">${g.title}</h2>
      <div class="pattern">${g.pattern}</div><p class="g-exp">${g.explain}</p>
      <div class="card list">${g.examples.map(e => `<div class="grow"><div><div class="ex-py">${e[0]}</div>${hzLine(e[1])}<div class="ex-en">${e[2]}</div></div>${sayBtn(e[1])}</div>`).join("")}</div>`,
      `<div class="foot"><button class="btn primary" onclick="next()">Practice it</button></div>`);
  } else if (st.t === "gbuild") {
    st.bank = st.bank || shuffle([...st.b.tiles, ...(st.b.extra || [])].map((t, i) => ({ t, i })));
    st.ans = st.ans || [];
    renderBuild(st);
  }
}

function renderQ(st, chosen) {
  if (S.settings.mute && st.q.type === "listen" && chosen === undefined) st.q = qFor(st.q.w, ["py2en", "en2py", "gap", "tone"]);
  const q = st.q, w = q.w, answered = chosen !== undefined;
  let prompt = "";
  if (q.type === "py2en") prompt = `<div class="card word"><div class="big-py">${w.py}</div>${hzLine(w.hz)}${sayBtn(w.hz)}</div>`;
  if (q.type === "en2py") prompt = `<div class="card word"><div class="big-en">${w.en}</div></div>`;
  if (q.type === "listen") prompt = `<div class="card word center"><button class="say huge" onclick="speak('${w.hz}')">🔊</button><div class="hint">Tap to play again</div></div>${answered ? "" : `<button class="cant" onclick="cantListen()">🔇 Can't listen now</button>`}`;
  if (q.type === "tone") prompt = `<div class="card word"><div class="big-en">${w.en}</div>${hzLine(w.hz)}${sayBtn(w.hz)}</div>`;
  if (q.type === "gap") prompt = `<div class="card word"><div class="gap-py">${q.gap}</div><div class="ex-en">${w.exEn}</div></div>`;
  const opts = q.opts.map((o, i) => {
    let cls = "opt";
    if (answered) { if (o.ok) cls += " right"; else if (i === chosen) cls += " wrong"; else cls += " fade"; }
    return `<button class="${cls}" ${answered ? "disabled" : `onclick="answerQ(${i})"`}>${o.t}</button>`;
  }).join("");
  let footer = "";
  if (answered) {
    const ok = q.opts[chosen].ok;
    footer = `<div class="feedback ${ok ? "good" : "bad"}"><div class="fb-t">${ok ? pick(["Correct!", "Nice!", "Hěn hǎo! 很好", "Exactly!", "Duì le! 对了"]) : "Not quite"}</div>
      <div class="fb-w"><b>${w.py}</b> <span class="hz">${w.hz}</span> — ${w.en}</div>
      ${ok ? "" : `<div class="fb-ex">${w.exPy}<br><span>${w.exEn}</span></div>`}
      <button class="btn ${ok ? "good" : "bad"}" onclick="next()">Continue</button></div>`;
  }
  shell(`${st.retry ? `<div class="chip warn">Try again</div>` : st.mode === "review" ? `<div class="chip">Review</div>` : ""}
    <div class="q-label">${q.label}</div>${prompt}<div class="opts">${opts}</div>`, footer);
  if (!answered && q.type === "listen") speak(w.hz);
}
function answerQ(i) {
  const st = cur(); if (st.done) return; st.done = true;
  const ok = st.q.opts[i].ok;
  st.chosen = i;
  record(ok, st);
  renderQ(st, i);
  speak(st.q.w.hz);
}

function renderBuild(st, result) {
  const b = st.b, used = new Set(st.ans.map(a => a.i));
  const ansHtml = st.ans.map((a, k) => `<button class="tile" ${result ? "disabled" : `onclick="unTile(${k})"`}>${a.t}</button>`).join("") || `<span class="placeholder">Tap the words below in the right order</span>`;
  const bankHtml = st.bank.map(a => `<button class="tile ${used.has(a.i) ? "ghost" : ""}" ${used.has(a.i) || result ? "disabled" : `onclick="addTile(${a.i})"`}>${a.t}</button>`).join("");
  let footer = result ? `<div class="feedback ${result === "good" ? "good" : "bad"}"><div class="fb-t">${result === "good" ? "Perfect!" : "Not quite"}</div>
      <div class="fb-w"><b>${b.tiles.join(" ")}</b> <span class="hz">${b.hz}</span></div>
      <button class="btn ${result}" onclick="next()">Continue</button></div>`
    : `<div class="foot"><button class="btn primary" ${st.ans.length ? "" : "disabled"} onclick="checkBuild()">Check</button></div>`;
  shell(`<div class="chip gram">${st.mode === "test" ? "Level test · build" : st.retry ? "Try again" : "Build the sentence"}</div>
    <div class="q-label">Say this in Chinese:</div><div class="card word"><div class="big-en">${b.en}</div></div>
    <div class="answer">${ansHtml}</div><div class="bank">${bankHtml}</div>`, footer);
}
function addTile(i) { const st = cur(); st.ans.push(st.bank.find(a => a.i === i)); renderBuild(st); }
function unTile(k) { const st = cur(); st.ans.splice(k, 1); renderBuild(st); }
function checkBuild() {
  const st = cur(); if (st.done) return; st.done = true;
  const ok = norm(st.ans.map(a => a.t).join(" ")) === norm(st.b.tiles.join(" "));
  st.result = ok ? "good" : "bad";
  record(ok, st);
  renderBuild(st, ok ? "good" : "bad");
  speak(st.b.hz);
}

// ---------- finish ----------
function finish() {
  save();
  const acc = sess.total ? Math.round(100 * sess.correct / sess.total) : 100;
  let title, body, extra = "";
  if (sess.kind === "test") {
    const L = LEVELS.find(x => x.id === sess.level);
    if (acc >= 80) {
      S.passed[L.id] = true; save();
      const nx = LEVELS.find(x => x.id === L.id + 1);
      title = "Level passed! 🎉"; body = nx ? `Level ${nx.id} · ${nx.title} is now unlocked.` : "You've completed every level!";
    } else { title = "Almost there"; body = "You need 80% to pass. Keep doing your daily sessions and try again — the words will get stronger."; }
  } else if (sess.kind === "practice") {
    title = "Practice done"; body = "Good extra work.";
  } else {
    title = "Session complete ✓";
    body = [sess.fresh ? `${sess.fresh} new words` : "", sess.reviewed ? `${sess.reviewed} reviewed` : "", sess.grams ? `${sess.grams} grammar point${sess.grams > 1 ? "s" : ""}` : ""].filter(Boolean).join(" · ");
    const L = currentLevel();
    if (L && levelReady(L)) extra = `<p class="next-note">🏅 You've covered all of Level ${L.id}. The level test is waiting on the home screen.</p>`;
  }
  $app.innerHTML = `<div class="sess"><div class="sess-body"><div class="finish">
    <div class="score">${acc}%</div><div class="score-k">accuracy</div>
    <h2>${title}</h2><p>${body}</p>${extra}</div></div>
    <div class="foot"><button class="btn primary" onclick="go('home')">Back to home</button></div></div>`;
  sess = null;
}

// ---------- boot ----------
render();
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

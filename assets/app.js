/* SEOUL QUEST · shared game logic for Day pages (Day 01 layout: 🎈 Balloon Pop + 🧩 Sentence Builder) */
"use strict";
(function () {
  const D = window.SEOUL_QUEST;
  const $ = s => document.querySelector(s);
  const app = $("#app");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = a => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };

  /* Romanisation: break very long words with hyphens (syllable-based), never IPA. */
  const HYPH = {
    gonghangcheoldo: "gong-hang-cheol-do",
    pyeonuijeom: "pyeon-ui-jeom",
    gyotongkadeu: "gyo-tong-ka-deu",
    chungjeonhae: "chung-jeon-hae",
    peulleoseu: "peul-leo-seu"
  };
  const romH = rom => String(rom).replace(/[A-Za-z]+/g, w => HYPH[w] || w);

  const WORDS = D.words;
  const SENTENCES = D.sentences;
  const TOTAL = { balloon: WORDS.length, build: SENTENCES.length };

  let progress = { balloonBest: 0, balloonDone: false, buildBest: 0, buildDone: false };
  try { progress = { ...progress, ...JSON.parse(localStorage.getItem(D.storageKey) || "{}") }; } catch (e) {}

  let state = null;
  let selectedMode = "mixed";
  let activeAudio = null;
  let audioToken = 0;
  const missing = new Set();

  function store() { try { localStorage.setItem(D.storageKey, JSON.stringify(progress)); } catch (e) {} updateProgress(); }
  function updateProgress() {
    const n = Number(!!progress.balloonDone) + Number(!!progress.buildDone);
    const chip = $("#progress");
    if (chip) chip.textContent = n + "/2 games" + (n === 2 ? " ✓" : "");
  }

  /* ---------- audio ---------- */
  function stopAudio() {
    audioToken++;
    if (activeAudio) { try { activeAudio.pause(); } catch (e) {} activeAudio = null; }
    if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
  }
  function setAudio(text, token) {
    if (token !== undefined && token !== audioToken) return;
    document.querySelectorAll("[data-audio-status]").forEach(el => { el.textContent = text; });
  }
  function sayDevice(ko, token) {
    if (token !== audioToken) return;
    if (!("speechSynthesis" in window)) { setAudio("Korean audio is unavailable on this device."); return; }
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => /^ko([-_]|$)/i.test(v.lang));
    if (voices.length && !voice) { setAudio("No Korean device voice — use the hint and read the romanisation."); return; }
    try {
      const u = new SpeechSynthesisUtterance(ko);
      u.lang = "ko-KR";
      if (voice) u.voice = voice;
      u.rate = 0.92;
      u.onstart = () => { if (token === audioToken) setAudio("Device Korean voice"); };
      u.onend = () => { if (token === audioToken) setAudio(""); };
      u.onerror = () => { if (token === audioToken) setAudio("Audio unavailable — use the hint."); };
      window.speechSynthesis.speak(u);
    } catch (e) { setAudio("Audio unavailable — use the hint."); }
  }
  function play(item) {
    if (!item) return;
    stopAudio();
    const token = audioToken;
    setAudio("Loading audio…");
    if (!item.id || missing.has(item.id)) { sayDevice(item.ko, token); return; }
    const audio = new Audio(D.audioPrefix + String(item.id).padStart(3, "0") + ".mp3");
    activeAudio = audio;
    let started = false, fallback = false;
    const fail = () => {
      if (token !== audioToken || fallback) return;
      fallback = true;
      missing.add(item.id);
      try { audio.pause(); } catch (e) {}
      if (activeAudio === audio) activeAudio = null;
      sayDevice(item.ko, token);          /* immediate fallback on error — no 2.5 s wait */
    };
    audio.addEventListener("playing", () => { started = true; if (token === audioToken) setAudio("Korean AI voice"); }, { once: true });
    audio.addEventListener("ended", () => { if (token === audioToken) setAudio(""); }, { once: true });
    audio.addEventListener("error", fail, { once: true });
    try { const p = audio.play(); if (p && p.catch) p.catch(fail); } catch (e) { fail(); }
    setTimeout(() => { if (!started) fail(); }, 4000);   /* only if neither playing nor error fired */
  }

  /* ---------- shell ---------- */
  function screen(html) {
    stopAudio();
    app.innerHTML = html;
    window.scrollTo({ top: 0, behavior: "instant" });
    updateProgress();
  }

  function home() {
    state = null;
    const p = progress;
    const both = p.balloonDone && p.buildDone;
    const H = D.hero;
    screen(`
      <section class="hero">
        <div class="hero-copy">
          <div class="eyebrow">${esc(H.eyebrow)}</div>
          <h1>${H.heading}</h1>
          <div class="hand">${esc(H.hand)}</div>
          <p>${esc(H.blurb)}</p>
          <span class="route">${esc(H.route)}</span>
        </div>
        <div class="map-art" role="img" aria-label="Hand-drawn map of Seoul from the travel book"></div>
      </section>
      <div class="section-title"><div class="hand">Choose your game</div><p>Two games · Best scores saved on this device</p></div>
      <div class="game-tiles">
        <button class="tile" data-game="balloon">
          ${p.balloonDone ? '<span class="done-badge">✓ Done</span>' : ""}
          <div class="airport-art" role="img" aria-label="Illustrated airport signs and arrivals"></div>
          <div class="tile-copy">
            <div class="eyebrow">Game 01 · 🎈 Balloon Pop</div>
            <h3>Pop the right balloon</h3>
            <p>Listen or read the meaning, then pop the Hangul balloon that matches.</p>
            <div class="tile-footer"><span>${p.balloonDone ? "Best: " + p.balloonBest + "/" + TOTAL.balloon + " ✓" : TOTAL.balloon + " balloons"}</span><span class="go">→</span></div>
          </div>
        </button>
        <button class="tile" data-game="build">
          ${p.buildDone ? '<span class="done-badge">✓ Done</span>' : ""}
          <div class="shop-art" role="img" aria-label="Illustrated Korean convenience store and transport card"></div>
          <div class="tile-copy">
            <div class="eyebrow">Game 02 · 🧩 Sentence Builder</div>
            <h3>Build a real sentence</h3>
            <p>Read the situation, then tap the word blocks in order to finish the sentence.</p>
            <div class="tile-footer"><span>${p.buildDone ? "Best: " + p.buildBest + "/" + TOTAL.build + " ✓" : TOTAL.build + " sentences"}</span><span class="go">→</span></div>
          </div>
        </button>
      </div>
      <section class="done-note">
        <div><b>${both ? "Day 01 complete ✓" : "Day 01 progress"}</b><p>Complete each game to mark it done ✓. Best scores stay on this device.</p></div>
        <div class="score-chips">
          <span class="score-chip ${p.balloonDone ? "ok" : ""}">🎈 ${p.balloonDone ? "Best: " + p.balloonBest + "/" + TOTAL.balloon + " ✓" : "Not played yet"}</span>
          <span class="score-chip ${p.buildDone ? "ok" : ""}">🧩 ${p.buildDone ? "Best: " + p.buildBest + "/" + TOTAL.build + " ✓" : "Not played yet"}</span>
        </div>
      </section>`);
    app.querySelectorAll("[data-game]").forEach(b => { b.onclick = () => setup(b.dataset.game); });
  }

  function frame(title, kicker, body, kind) {
    const isBalloon = kind === "balloon";
    const best = isBalloon ? progress.balloonBest : progress.buildBest;
    const done = isBalloon ? progress.balloonDone : progress.buildDone;
    return `<div class="game-head"><div><div class="eyebrow">${kicker}</div><h2>${title}</h2></div><button class="linkbtn" id="back">← Home</button></div>
      <div class="game-layout">
        <div class="panel"><div class="panel-content">${body}</div></div>
        <aside class="side">
          <div class="${isBalloon ? "airport-art" : "shop-art"}" role="img" aria-label="Illustration from the Seoul Quest book"></div>
          <h3>${isBalloon ? "Follow the Hangeul" : "Real-life Korean"}</h3>
          <p>${isBalloon ? "Look for these words on airport signs and at the station." : "Read the situation and build what you would really say."}</p>
          <div class="stats"><span>Best</span><b>${best}/${TOTAL[kind]}${done ? " ✓" : ""}</b></div>
        </aside>
      </div>`;
  }

  /* ---------- setup ---------- */
  function setup(kind) {
    state = null;
    if (kind === "balloon") {
      screen(frame("Balloon Pop", "Game 01", `
        <div class="setup">
          <div class="hand">Follow the Hangeul</div>
          <p>Twelve Day 01 words from your book. Listen to the word or read the meaning, then pop the right balloon.</p>
          <div class="segment" role="group" aria-label="Balloon mode">
            <button data-mode="mixed">Mixed</button><button data-mode="listen">Listen</button><button data-mode="meaning">Meaning</button>
          </div>
          <p id="mode-description"></p>
          <button class="primary" id="start">Start game →</button>
        </div>`, "balloon"));
      const desc = { mixed: "Half listening, half meaning — the full Day 01 mix.", listen: "Listen to the Korean word, then pop the matching Hangul balloon.", meaning: "Read the English meaning, then pop the matching Hangul balloon." };
      const syncMode = () => {
        app.querySelectorAll("[data-mode]").forEach(b => { const on = b.dataset.mode === selectedMode; b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
        $("#mode-description").textContent = desc[selectedMode];
      };
      app.querySelectorAll("[data-mode]").forEach(b => { b.onclick = () => { selectedMode = b.dataset.mode; syncMode(); }; });
      syncMode();
    } else {
      screen(frame("Sentence Builder", "Game 02", `
        <div class="setup">
          <div class="hand">Build a real sentence</div>
          <p>Eight Day 01 sentences from your book. Read the situation, then tap the word blocks in order to finish the sentence.</p>
          <div class="prompt cash"><b>8 sentences from your Day 01 book</b><p>T-money, the airport train, hotel check-in, food delivery and the convenience store.</p></div>
          <button class="primary" id="start">Start game →</button>
        </div>`, "build"));
    }
    $("#back").onclick = home;
    $("#start").onclick = () => start(kind);
  }
  function start(kind) { if (kind === "balloon") startBalloon(); else startBuild(); }

  /* ================= 🎈 Balloon Pop ================= */
  function startBalloon() {
    const pool = shuffle(WORDS).map((w, i) => ({ item: w, type: selectedMode === "mixed" ? (i % 2 === 0 ? "listen" : "meaning") : selectedMode }));
    state = { kind: "balloon", pool, i: 0, score: 0, attempts: 0, solved: false, review: [] };
    questionBalloon();
  }

  function questionBalloon() {
    const { pool, i, score } = state;
    const { item, type } = pool[i];
    const distractors = shuffle(WORDS.filter(w => w.id !== item.id)).slice(0, 3);
    state.choices = shuffle([item, ...distractors]);
    state.attempts = 0;
    state.solved = false;

    const promptHtml = type === "listen"
      ? `<div class="prompt-title">Listen and pop the right balloon</div>
         <button class="listen" id="playTarget">▶ Listen</button>
         <div class="audio-status" role="status" data-audio-status></div>`
      : `<div class="prompt-title">Read the meaning and pop the right balloon</div>
         <div class="meaning">${esc(item.en)}</div>`;

    const body = `
      <div class="status-row"><span>Balloon ${i + 1} of ${pool.length}</span><span>${score} correct</span></div>
      <div class="track" aria-label="Progress"><div style="width:${(i / pool.length) * 100}%"></div></div>
      <div class="prompt">
        ${promptHtml}
        <button class="hint-toggle" id="hintToggle" aria-expanded="false">Show hint (로마자 + English)</button>
        <div class="hint-box" id="hintBox" hidden><span class="rom">${esc(romH(item.rom))}</span> · <span>${esc(item.en)}</span></div>
      </div>
      <div class="balloon-stage" id="stage" aria-label="Balloons">
        ${state.choices.map((w, j) => `<button class="balloon" data-id="${w.id}" style="--i:${j}" aria-label="Pop the balloon ${esc(w.ko)}"><span class="balloon-body"><span class="balloon-ko" lang="ko">${esc(w.ko)}</span></span><span class="balloon-string" aria-hidden="true"></span></button>`).join("")}
      </div>
      <div class="feedback" id="feedback" aria-live="polite"></div>
      <div class="action-row"><button class="outline" id="restart">Restart</button><button class="primary" id="next" disabled>${i === pool.length - 1 ? "See results" : "Next balloon"} →</button></div>`;

    screen(frame("Balloon Pop", "Game 01", body, "balloon"));
    bindCommon("balloon");
    const playTarget = $("#playTarget");
    if (playTarget) playTarget.onclick = () => play(item);
    $("#hintToggle").onclick = () => toggleHint();
    app.querySelectorAll(".balloon").forEach(b => { b.onclick = () => popBalloon(Number(b.dataset.id), b); });
    $("#next").onclick = () => { if (state.i + 1 === state.pool.length) resultsBalloon(); else { state.i++; questionBalloon(); } };
  }

  function toggleHint() {
    const btn = $("#hintToggle"), box = $("#hintBox");
    if (!btn || !box) return;
    const open = box.hidden;
    box.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Hide hint (로마자 + English)" : "Show hint (로마자 + English)";
  }

  function popBalloon(id, btn) {
    if (!state || state.solved || btn.disabled) return;
    const item = state.pool[state.i].item;
    const f = $("#feedback");
    if (id === item.id) {
      state.solved = true;
      btn.classList.add("correct", "pop");
      if (state.attempts === 0) state.score++;
      if (state.attempts > 0) state.review.push({ item });
      app.querySelectorAll(".balloon").forEach(b => { b.disabled = true; });
      f.className = "feedback";
      f.innerHTML = `<strong>팡! Correct!</strong>
        <p><b lang="ko">${esc(item.ko)}</b> · <span class="rom">${esc(romH(item.rom))}</span> — ${esc(item.en)}</p>
        <button class="listen secondary" id="playAudio">▶ Hear it</button>
        <div class="audio-status" role="status" data-audio-status></div>`;
      $("#playAudio").onclick = () => play(item);
      $("#hintBox").hidden = true;
      $("#hintToggle").hidden = true;
      $("#next").disabled = false;
      const s = app.querySelector(".status-row span:last-child"); if (s) s.textContent = state.score + " correct";
      const t = app.querySelector(".track div"); if (t) t.style.width = ((state.i + 1) / state.pool.length) * 100 + "%";
      play(item);
    } else {
      state.attempts++;
      btn.classList.add("wrong");
      btn.disabled = true;
      f.className = "feedback wrong";
      f.innerHTML = `<strong>Not quite — pop another balloon.</strong>`;
    }
  }

  function resultsBalloon() {
    const { pool, score, review } = state;
    progress.balloonBest = Math.max(Number(progress.balloonBest) || 0, score);
    progress.balloonDone = true;
    store();
    const other = progress.buildDone ? "Back to home" : "Try 🧩 Sentence Builder";
    const body = `<div class="result"><div><div class="hand">Game complete!</div><h2>${score === pool.length ? "Excellent!" : "Nice work!"}</h2><div class="result-score">${score} / ${pool.length}</div><p>Best: ${progress.balloonBest}/${pool.length} ✓ · saved on this device.</p></div><div class="big-check" aria-hidden="true">✓</div></div>
      ${review.length
        ? `<div class="review-list"><h3>Words to review</h3>${review.map(r => `<div class="review-item"><strong lang="ko">${esc(r.item.ko)}</strong><p>${esc(romH(r.item.rom))} · ${esc(r.item.en)}</p></div>`).join("")}</div>`
        : `<p class="all-perfect">Perfect run — every balloon popped on the first try! 🎈</p>`}
      <div class="action-row"><button class="outline" id="again">Play again</button><button class="primary" id="other">${other} →</button></div>`;
    screen(frame("Balloon Pop", "Results", body, "balloon"));
    $("#back").onclick = home;
    $("#again").onclick = () => setup("balloon");
    $("#other").onclick = () => { if (progress.buildDone) { home(); } else { setup("build"); } };
  }

  /* ================= 🧩 Sentence Builder ================= */
  function startBuild() {
    state = { kind: "build", pool: shuffle(SENTENCES), i: 0, score: 0, attempts: 0, solved: false, review: [], blocks: [], order: [], placed: [], wrongFlash: false };
    questionBuild();
  }

  function questionBuild() {
    const { pool, i, score } = state;
    const item = pool[i];
    state.blocks = item.blocks.map((text, idx) => ({ idx, text }));
    state.order = shuffledOrder(state.blocks);
    state.placed = [];
    state.attempts = 0;
    state.solved = false;
    state.wrongFlash = false;

    const body = `
      <div class="status-row"><span>Sentence ${i + 1} of ${pool.length}</span><span>${score} correct</span></div>
      <div class="track" aria-label="Progress"><div style="width:${(i / pool.length) * 100}%"></div></div>
      <div class="prompt build-prompt">
        <div class="prompt-title">${item.who === "staff" ? "Hotel staff says" : "You say"}</div>
        <p class="context">${esc(item.situation)}</p>
        <div class="meaning">“${esc(item.en)}”</div>
        <button class="hint-toggle" id="hintToggle" aria-expanded="false">Show hint (로마자 + English)</button>
        <div class="hint-box" id="hintBox" hidden><span class="rom">${esc(romH(item.rom))}</span><br><span>${esc(item.en)}</span></div>
      </div>
      <div class="answer-zone" id="answerZone" aria-label="Your sentence"></div>
      <div class="block-pool" id="blockPool" aria-label="Word blocks"></div>
      <div class="feedback" id="feedback" aria-live="polite"></div>
      <div class="action-row"><button class="outline" id="restart">Restart</button><button class="primary" id="next" disabled>${i === pool.length - 1 ? "See results" : "Next sentence"} →</button></div>`;

    screen(frame("Sentence Builder", "Game 02", body, "build"));
    bindCommon("build");
    $("#hintToggle").onclick = () => toggleHint();
    renderBuild();
    $("#next").onclick = () => { if (state.i + 1 === state.pool.length) resultsBuild(); else { state.i++; questionBuild(); } };
  }

  function shuffledOrder(blocks) {
    let order = shuffle(blocks);
    let guard = 0;
    while (blocks.length > 1 && order.every((b, k) => b.idx === k) && guard++ < 30) order = shuffle(blocks);
    return order;
  }

  function renderBuild() {
    const zone = $("#answerZone"), poolEl = $("#blockPool");
    if (!zone || !poolEl) return;
    if (state.solved) {
      zone.classList.add("correct");
      zone.classList.remove("wrong");
      zone.innerHTML = state.placed.map(idx => {
        const b = state.blocks.find(x => x.idx === idx);
        return `<span class="block placed" lang="ko">${esc(b.text)}</span>`;
      }).join("");
      poolEl.innerHTML = `<span class="pool-empty">Sentence complete ✓ — tap “Hear the sentence” below.</span>`;
      return;
    }
    zone.classList.toggle("wrong", !!state.wrongFlash);
    zone.innerHTML = state.placed.length
      ? state.placed.map(idx => {
          const b = state.blocks.find(x => x.idx === idx);
          return `<button class="block placed" data-remove="${idx}" lang="ko" aria-label="Take back ${esc(b.text)}">${esc(b.text)}</button>`;
        }).join("")
      : `<span class="zone-hint">Tap the word blocks below in the right order.</span>`;
    poolEl.innerHTML = state.order.map(b => {
      const used = state.placed.includes(b.idx);
      return `<button class="block pool-block" data-add="${b.idx}" lang="ko" ${used ? 'disabled aria-hidden="true"' : ""}>${esc(b.text)}</button>`;
    }).join("");
    zone.querySelectorAll("[data-remove]").forEach(b => {
      b.onclick = () => {
        if (state.solved) return;
        state.placed = state.placed.filter(x => x !== Number(b.dataset.remove));
        state.wrongFlash = false;
        renderBuild();
      };
    });
    poolEl.querySelectorAll("[data-add]").forEach(b => {
      b.onclick = () => {
        if (state.solved) return;
        const idx = Number(b.dataset.add);
        if (state.placed.includes(idx)) return;
        state.placed.push(idx);
        state.wrongFlash = false;
        renderBuild();
        if (state.placed.length === state.blocks.length) checkBuild();
      };
    });
  }

  function checkBuild() {
    const item = state.pool[state.i];
    const ok = state.placed.every((idx, k) => idx === k);
    const f = $("#feedback");
    if (ok) {
      state.solved = true;
      if (state.attempts === 0) state.score++;
      if (state.attempts > 0) state.review.push({ item });
      renderBuild();
      f.className = "feedback";
      f.innerHTML = `<strong>Correct! ✓</strong>
        <p><b lang="ko">${esc(item.ko)}</b></p>
        <p><span class="rom">${esc(romH(item.rom))}</span> — ${esc(item.en)}</p>
        <button class="listen secondary" id="playAudio">▶ Hear the sentence</button>
        <div class="audio-status" role="status" data-audio-status></div>`;
      $("#playAudio").onclick = () => play(item);
      $("#hintBox").hidden = true;
      $("#hintToggle").hidden = true;
      $("#next").disabled = false;
      const s = app.querySelector(".status-row span:last-child"); if (s) s.textContent = state.score + " correct";
      const t = app.querySelector(".track div"); if (t) t.style.width = ((state.i + 1) / state.pool.length) * 100 + "%";
      play(item);
    } else {
      state.attempts++;
      state.wrongFlash = true;
      renderBuild();
      f.className = "feedback wrong";
      f.innerHTML = `<strong>Not quite — tap a block above to take it back, then try again.</strong>`;
    }
  }

  function resultsBuild() {
    const { pool, score, review } = state;
    progress.buildBest = Math.max(Number(progress.buildBest) || 0, score);
    progress.buildDone = true;
    store();
    const other = progress.balloonDone ? "Back to home" : "Try 🎈 Balloon Pop";
    const body = `<div class="result"><div><div class="hand">Game complete!</div><h2>${score === pool.length ? "Excellent!" : "Nice work!"}</h2><div class="result-score">${score} / ${pool.length}</div><p>Best: ${progress.buildBest}/${pool.length} ✓ · saved on this device.</p></div><div class="big-check" aria-hidden="true">✓</div></div>
      ${review.length
        ? `<div class="review-list"><h3>Sentences to review</h3>${review.map(r => `<div class="review-item"><strong lang="ko">${esc(r.item.ko)}</strong><p>${esc(romH(r.item.rom))} · ${esc(r.item.en)}</p></div>`).join("")}</div>`
        : `<p class="all-perfect">Perfect run — every sentence built on the first try! 🧩</p>`}
      <div class="action-row"><button class="outline" id="again">Play again</button><button class="primary" id="other">${other} →</button></div>`;
    screen(frame("Sentence Builder", "Results", body, "build"));
    $("#back").onclick = home;
    $("#again").onclick = () => setup("build");
    $("#other").onclick = () => { if (progress.balloonDone) { home(); } else { setup("balloon"); } };
  }

  function bindCommon(kind) {
    $("#back").onclick = home;
    $("#restart").onclick = () => setup(kind);
  }

  $("#home").onclick = home;
  home();
})();

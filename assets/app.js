/* SEOUL QUEST · shared game logic for Day pages
   Games: 🎈 Balloon Pop · 🧩 Sentence Builder · 🃏 Pair Match · 🔤 Word Path
   Each Day picks its games through SEOUL_QUEST.games (default: balloon + build). */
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
    peulleoseu: "peul-leo-seu",
    gyeongbokgungyeok: "gyeong-bok-gung-yeok",
    gwanghwamunyeok: "gwang-hwa-mun-yeok",
    deureogayo: "deu-reo-ga-yo",
    deureogaji: "deu-reo-ga-ji",
    hangugeseo: "han-gu-ge-seo",
    chulgueyeyo: "chul-gu-ye-yo",
    tteokbokki: "tteok-bok-ki",
    gyeranppang: "gye-ran-ppang",
    jeonmangdae: "jeon-mang-dae",
    kalguksurang: "kal-guk-su-rang",
    maejangeseo: "mae-jang-e-seo",
    seonkeurim: "seon-keu-rim",
    chucheonhae: "chu-cheon-hae",
    geonneopyeon: "geon-neo-pyeon",
    samgyeopsal: "sam-gyeop-sal",
    insaengnekeot: "in-saeng-ne-keot",
    gonggitbap: "gong-git-bap",
    bindaetteok: "bin-dae-tteok",
    kkomagimbap: "kko-ma-gim-bap",
    donggeurangttaeng: "dong-geu-rang-ttaeng",
    basakhaeyo: "ba-sak-hae-yo",
    jjolgihaeyo: "jjol-gi-hae-yo",
    magamdwaesseoyo: "ma-gam-dwae-sseo-yo",
    sinbunjeung: "sin-bun-jeung",
    bannapaeya: "ban-na-pae-ya",
    bannaphaedo: "ban-nap-hae-do",
    nureumyeon: "nu-reu-myeon",
    naeryeogamyeon: "nae-ryeo-ga-myeon",
    jusillaeyo: "ju-sil-lae-yo",
    gajyeogado: "ga-jyeo-ga-do",
    jjimjilbang: "jjim-jil-bang",
    jjimjilbok: "jjim-jil-bok",
    geimsenteo: "geim-sen-teo",
    yeonghwagwan: "yeong-hwa-gwan",
    dongjeongyohwangi: "dong-jeon-gyo-hwan-gi",
    inhyeongppopgi: "in-hyeong-ppo-pi",
    gyeoljehaeyo: "gyeol-je-hae-yo",
    jeongsanhasimyeon: "jeong-san-ha-si-myeon",
    yeollyeoyo: "yeol-lyeo-yo",
    dongjeoneun: "dong-jeo-neun",
    gosokbeoseu: "go-sok-beo-seu",
    seunggangjang: "seung-gang-jang",
    seunggangjangieyo: "seung-gang-jang-i-e-yo",
    wangbogeuro: "wang-bo-geu-ro",
    jangimyeon: "jang-i-myeon",
    deungnokhae: "deung-nok-hae",
    chwaryeong: "chwa-ryeong",
    teuksanmul: "teuk-san-mul",
    yumyeonghaeyo: "yu-myeong-hae-yo",
    gugyeonghaneun: "gu-gyeong-ha-neun",
    geollyeoyo: "geol-lyeo-yo",
    yeogiseoman: "yeo-gi-seo-man",
    saenggakboda: "saeng-gak-bo-da",
    peoseuneol: "peo-seu-neol",
    yeyakasyeosseoyo: "ye-yak-a-syeo-sseo-yo",
    ganeunghaeyo: "ga-neung-hae-yo",
    sisulbadeun: "si-sul-ba-deun",
    cheoeumieyo: "cheo-eum-i-e-yo",
    jareulkkayo: "ja-reul-kka-yo",
    jeongdomanyo: "jeong-do-man-yo",
    deurilkkayo: "deu-ril-kka-yo",
    juuisahang: "ju-ui-sa-hang",
    hyeongeumyeongsujeung: "hyeon-geum-yeong-su-jeung",
    jeongniphaseyo: "jeong-nip-ha-se-yo",
    yutonggihan: "yu-tong-gi-han",
    yutonggihani: "yu-tong-gi-ha-ni",
    eonjekkajiyeyo: "eon-je-kka-ji-ye-yo",
    sisikhaedo: "si-sik-hae-do",
    deusimyeon: "deu-si-myeon",
    ppajyeosseoyo: "ppa-jyeo-sseo-yo",
    hwanbulbadeul: "hwan-bul-ba-deul",
    bullisugeo: "bul-li-su-geo",
    gyeongchalseo: "gyeong-chal-seo",
    eunggeupsil: "eung-geup-sil",
    jillyogirok: "jil-lyo-gi-rok",
    ireobeoryeosseoyo: "i-reo-beo-ryeo-sseo-yo",
    meseukkeowoyo: "me-seuk-kkeo-wo-yo",
    yeohaengja: "yeo-haeng-ja",
    jeungsangi: "jeung-sang-i",
    jumunbeonho: "ju-mun-beon-ho",
    deungsanno: "deung-san-no",
    yeogwoneul: "yeo-gwon-eul"
  };
  const romH = rom => String(rom).replace(/[A-Za-z]+/g, w => HYPH[w] || w);

  const GAMES = (D.games && D.games.length ? D.games : ["balloon", "build"]).slice(0, 3);
  const WORDS = D.words || [];
  const SENTENCES = D.sentences || [];
  const PAIRS = D.pairs || [];
  const WORDPATH = D.wordpath || [];
  const TOTAL = { balloon: WORDS.length, build: SENTENCES.length, match: PAIRS.length, wordpath: WORDPATH.length };
  const NUM = { 2: "Two", 3: "Three", 4: "Four", 5: "Five", 6: "Six", 7: "Seven", 8: "Eight", 9: "Nine", 10: "Ten", 11: "Eleven", 12: "Twelve" };

  const META = {
    balloon: {
      name: "Balloon Pop", icon: "🎈", unit: "balloons",
      tileTitle: "Pop the right balloon",
      tileText: "Listen or read the meaning, then pop the Hangul balloon that matches.",
      setupHand: "Follow the Hangeul",
      sideTitle: "Follow the Hangeul",
      sideText: "Look for these words on signs and menus around Seoul.",
      review: "Words to review",
      perfect: "Perfect run — every balloon popped on the first try! 🎈"
    },
    build: {
      name: "Sentence Builder", icon: "🧩", unit: "sentences",
      tileTitle: "Build a real sentence",
      tileText: "Read the situation, then tap the word blocks in order to finish the sentence.",
      setupHand: "Build a real sentence",
      sideTitle: "Real-life Korean",
      sideText: "Read the situation and build what you would really say.",
      review: "Sentences to review",
      perfect: "Perfect run — every sentence built on the first try! 🧩"
    },
    match: {
      name: "Pair Match", icon: "🃏", unit: "pairs",
      tileTitle: "Match the pairs",
      tileText: "Flip two cards and match the Hangul with its English meaning.",
      setupHand: "Match & listen",
      sideTitle: "Match & listen",
      sideText: "Tap a Hangul card to hear it, then find its English match.",
      review: "Pairs to review",
      perfect: "Perfect run — every pair matched on the first try! 🃏"
    },
    wordpath: {
      name: "Word Path", icon: "🔤", unit: "words",
      tileTitle: "Connect the syllables",
      tileText: "Drag across neighbouring tiles — or tap them one by one — to spell the Korean word.",
      setupHand: "Connect the syllables",
      sideTitle: "Connect & listen",
      sideText: "Drag across neighbouring tiles to build each Korean word from its syllables.",
      review: "Words to review",
      perfect: "Perfect run — every word connected on the first try! 🔤"
    }
  };
  const COPY = D.copy || {};
  function copyFor(kind) {
    const m = META[kind];
    const n = TOTAL[kind];
    const def = {
      sideText: m.sideText,
      setupText: kind === "balloon"
        ? `${NUM[n] || n} Day ${D.day} words from your book. Listen to the word or read the meaning, then pop the right balloon.`
        : kind === "build"
          ? `${NUM[n] || n} Day ${D.day} sentences from your book. Read the situation, then tap the word blocks in order to finish the sentence.`
          : kind === "match"
            ? `${NUM[n] || n} Day ${D.day} pairs from your book. Flip two cards and match each Hangul card with its English meaning.`
            : `${NUM[n] || n} Day ${D.day} words from your book. Read the meaning, then drag across neighbouring tiles — or tap them one by one — to spell the Korean word.`,
      noteTitle: kind === "balloon"
        ? `${n} words from your Day ${D.day} book`
        : kind === "build"
          ? `${n} sentences from your Day ${D.day} book`
          : kind === "match"
            ? `${n} pairs from your Day ${D.day} book`
            : `${n} words from your Day ${D.day} book`,
      noteText: kind === "build" && D.day === "01"
        ? "T-money, the airport train, hotel check-in, food delivery and the convenience store."
        : "Everyday Korean from your travel book."
    };
    if (D.day === "01" && kind === "balloon") def.sideText = "Look for these words on airport signs and at the station.";
    return Object.assign(def, COPY[kind] || {});
  }
  const kickerFor = kind => "Game 0" + (GAMES.indexOf(kind) + 1);
  const artFor = kind => GAMES.indexOf(kind) === 0 ? "airport-art" : "shop-art";

  let progress = {};
  GAMES.forEach(g => { progress[g + "Best"] = 0; progress[g + "Done"] = false; });
  try { progress = { ...progress, ...JSON.parse(localStorage.getItem(D.storageKey) || "{}") }; } catch (e) {}

  let state = null;
  let selectedMode = "mixed";
  let activeAudio = null;
  let audioToken = 0;
  const missing = new Set();

  function store() { try { localStorage.setItem(D.storageKey, JSON.stringify(progress)); } catch (e) {} updateProgress(); }
  function updateProgress() {
    const n = GAMES.filter(g => progress[g + "Done"]).length;
    const chip = $("#progress");
    if (chip) chip.textContent = n + "/" + GAMES.length + " games" + (n === GAMES.length ? " ✓" : "");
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
    const allDone = GAMES.every(g => progress[g + "Done"]);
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
      <div class="section-title"><div class="hand">Choose your game</div><p>${NUM[GAMES.length] || GAMES.length} games · Best scores saved on this device</p></div>
      <div class="game-tiles${GAMES.length > 2 ? " three" : ""}">
        ${GAMES.map((g, idx) => {
          const m = META[g], done = !!p[g + "Done"], best = p[g + "Best"];
          return `<button class="tile" data-game="${g}">
          ${done ? '<span class="done-badge">✓ Done</span>' : ""}
          <div class="${idx === 0 ? "airport-art" : "shop-art"}" role="img" aria-label="Illustration from the Seoul Quest book"></div>
          <div class="tile-copy">
            <div class="eyebrow">Game 0${idx + 1} · ${m.icon} ${esc(m.name)}</div>
            <h3>${esc(m.tileTitle)}</h3>
            <p>${esc(m.tileText)}</p>
            <div class="tile-footer"><span>${done ? "Best: " + best + "/" + TOTAL[g] + " ✓" : TOTAL[g] + " " + m.unit}</span><span class="go">→</span></div>
          </div>
        </button>`;
        }).join("")}
      </div>
      <section class="done-note">
        <div><b>${allDone ? "Day " + D.day + " complete ✓" : "Day " + D.day + " progress"}</b><p>Complete each game to mark it done ✓. Best scores stay on this device.</p></div>
        <div class="score-chips">
          ${GAMES.map(g => {
            const m = META[g], done = !!p[g + "Done"], best = p[g + "Best"];
            return `<span class="score-chip ${done ? "ok" : ""}">${m.icon} ${done ? "Best: " + best + "/" + TOTAL[g] + " ✓" : "Not played yet"}</span>`;
          }).join("")}
        </div>
      </section>`);
    app.querySelectorAll("[data-game]").forEach(b => { b.onclick = () => setup(b.dataset.game); });
  }

  function frame(title, kicker, body, kind) {
    const m = META[kind];
    const best = progress[kind + "Best"];
    const done = progress[kind + "Done"];
    const cp = copyFor(kind);
    return `<div class="game-head"><div><div class="eyebrow">${kicker}</div><h2>${title}</h2></div><button class="linkbtn" id="back">← Home</button></div>
      <div class="game-layout">
        <div class="panel"><div class="panel-content">${body}</div></div>
        <aside class="side">
          <div class="${artFor(kind)}" role="img" aria-label="Illustration from the Seoul Quest book"></div>
          <h3>${esc(m.sideTitle)}</h3>
          <p>${esc(cp.sideText)}</p>
          <div class="stats"><span>Best</span><b>${best}/${TOTAL[kind]}${done ? " ✓" : ""}</b></div>
        </aside>
      </div>`;
  }

  /* ---------- setup ---------- */
  function setup(kind) {
    state = null;
    const cp = copyFor(kind);
    const m = META[kind];
    if (kind === "balloon") {
      screen(frame("Balloon Pop", kickerFor("balloon"), `
        <div class="setup">
          <div class="hand">${esc(m.setupHand)}</div>
          <p>${esc(cp.setupText)}</p>
          <div class="segment" role="group" aria-label="Balloon mode">
            <button data-mode="mixed">Mixed</button><button data-mode="listen">Listen</button><button data-mode="meaning">Meaning</button>
          </div>
          <p id="mode-description"></p>
          <button class="primary" id="start">Start game →</button>
        </div>`, "balloon"));
      const desc = { mixed: `Half listening, half meaning — the full Day ${D.day} mix.`, listen: "Listen to the Korean word, then pop the matching Hangul balloon.", meaning: "Read the English meaning, then pop the matching Hangul balloon." };
      const syncMode = () => {
        app.querySelectorAll("[data-mode]").forEach(b => { const on = b.dataset.mode === selectedMode; b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
        $("#mode-description").textContent = desc[selectedMode];
      };
      app.querySelectorAll("[data-mode]").forEach(b => { b.onclick = () => { selectedMode = b.dataset.mode; syncMode(); }; });
      syncMode();
    } else if (kind === "build") {
      screen(frame("Sentence Builder", kickerFor("build"), `
        <div class="setup">
          <div class="hand">${esc(m.setupHand)}</div>
          <p>${esc(cp.setupText)}</p>
          <div class="prompt cash"><b>${esc(cp.noteTitle)}</b><p>${esc(cp.noteText)}</p></div>
          <button class="primary" id="start">Start game →</button>
        </div>`, "build"));
    } else if (kind === "match") {
      screen(frame("Pair Match", kickerFor("match"), `
        <div class="setup">
          <div class="hand">${esc(m.setupHand)}</div>
          <p>${esc(cp.setupText)}</p>
          <div class="prompt cash"><b>${esc(cp.noteTitle)}</b><p>${esc(cp.noteText)}</p></div>
          <button class="primary" id="start">Start game →</button>
        </div>`, "match"));
    } else {
      screen(frame("Word Path", kickerFor("wordpath"), `
        <div class="setup">
          <div class="hand">${esc(m.setupHand)}</div>
          <p>${esc(cp.setupText)}</p>
          <div class="prompt cash"><b>${esc(cp.noteTitle)}</b><p>${esc(cp.noteText)}</p></div>
          <button class="primary" id="start">Start game →</button>
        </div>`, "wordpath"));
    }
    $("#back").onclick = home;
    $("#start").onclick = () => start(kind);
  }
  function start(kind) {
    if (kind === "balloon") startBalloon();
    else if (kind === "build") startBuild();
    else if (kind === "wordpath") startWordpath();
    else startMatch();
  }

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

    screen(frame("Balloon Pop", kickerFor("balloon"), body, "balloon"));
    bindCommon("balloon");
    const playTarget = $("#playTarget");
    if (playTarget) playTarget.onclick = () => play(item);
    $("#hintToggle").onclick = () => toggleHint();
    app.querySelectorAll(".balloon").forEach(b => { b.onclick = () => popBalloon(Number(b.dataset.id), b); });
    $("#next").onclick = () => { if (state.i + 1 === state.pool.length) finishGame("balloon"); else { state.i++; questionBalloon(); } };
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
        <div class="prompt-title">${item.who === "staff" ? esc(item.role || "Staff") + " says" : "You say"}</div>
        <p class="context">${esc(item.situation)}</p>
        <div class="meaning">“${esc(item.en)}”</div>
        <button class="hint-toggle" id="hintToggle" aria-expanded="false">Show hint (로마자 + English)</button>
        <div class="hint-box" id="hintBox" hidden><span class="rom">${esc(romH(item.rom))}</span><br><span>${esc(item.en)}</span></div>
      </div>
      <div class="answer-zone" id="answerZone" aria-label="Your sentence"></div>
      <div class="block-pool" id="blockPool" aria-label="Word blocks"></div>
      <div class="feedback" id="feedback" aria-live="polite"></div>
      <div class="action-row"><button class="outline" id="restart">Restart</button><button class="primary" id="next" disabled>${i === pool.length - 1 ? "See results" : "Next sentence"} →</button></div>`;

    screen(frame("Sentence Builder", kickerFor("build"), body, "build"));
    bindCommon("build");
    $("#hintToggle").onclick = () => toggleHint();
    renderBuild();
    $("#next").onclick = () => { if (state.i + 1 === state.pool.length) finishGame("build"); else { state.i++; questionBuild(); } };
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

  /* ================= 🃏 Pair Match ================= */
  const MATCH_ROUND_SIZE = 4;

  function startMatch() {
    const pool = shuffle(PAIRS);
    const rounds = [];
    for (let k = 0; k < pool.length; k += MATCH_ROUND_SIZE) rounds.push(pool.slice(k, k + MATCH_ROUND_SIZE));
    state = { kind: "match", rounds, r: 0, score: 0, matchedTotal: 0, mistakes: new Set(), review: [], roundMatched: new Set(), cards: [], flipped: [], lock: false };
    questionMatch();
  }

  function questionMatch() {
    const { rounds, r, score } = state;
    const roundPairs = rounds[r];
    state.cards = shuffle(roundPairs.flatMap(p => [
      { uid: p.id + "-ko", pid: p.id, side: "ko", item: p },
      { uid: p.id + "-en", pid: p.id, side: "en", item: p }
    ]));
    state.flipped = [];
    state.roundMatched = new Set();
    state.lock = false;

    const body = `
      <div class="status-row"><span>Round ${r + 1} of ${rounds.length}</span><span>${score} correct</span></div>
      <div class="track" aria-label="Progress"><div style="width:${(state.matchedTotal / PAIRS.length) * 100}%"></div></div>
      <div class="prompt build-prompt">
        <div class="prompt-title">Flip two cards and find a matching pair</div>
        <p class="context">Match each Hangul card with its English meaning. Tap a Hangul card to hear it.</p>
        <button class="hint-toggle" id="hintToggle" aria-expanded="false">Show hint (로마자 + English)</button>
        <div class="hint-box" id="hintBox" hidden>${roundPairs.map(p => `<div class="hint-row"><b lang="ko">${esc(p.ko)}</b> <span class="rom">${esc(romH(p.rom))}</span> · ${esc(p.en)}</div>`).join("")}</div>
      </div>
      <div class="match-board" id="matchBoard" aria-label="Pair cards">
        ${state.cards.map((c, ci) => `<button class="mcard" data-ci="${ci}" aria-label="Card ${ci + 1}" aria-pressed="false" ${c.side === "ko" ? 'lang="ko"' : ""}><span class="mcard-text">${esc(c.side === "ko" ? c.item.ko : c.item.en)}</span></button>`).join("")}
      </div>
      <div class="feedback" id="feedback" aria-live="polite"></div>
      <div class="audio-status" role="status" data-audio-status></div>
      <div class="action-row"><button class="outline" id="restart">Restart</button><button class="primary" id="next" disabled>${r === rounds.length - 1 ? "See results" : "Next round"} →</button></div>`;

    screen(frame("Pair Match", kickerFor("match"), body, "match"));
    bindCommon("match");
    $("#hintToggle").onclick = () => toggleHint();
    app.querySelectorAll(".mcard").forEach(b => { b.onclick = () => flipCard(Number(b.dataset.ci)); });
    $("#next").onclick = () => {
      if (state.r + 1 === state.rounds.length) finishGame("match");
      else { state.r++; questionMatch(); }
    };
  }

  function flipCard(ci) {
    if (!state || state.kind !== "match" || state.lock) return;
    const card = state.cards[ci];
    if (!card || state.flipped.includes(ci) || state.roundMatched.has(card.pid)) return;
    const btn = app.querySelector(`.mcard[data-ci="${ci}"]`);
    if (!btn || btn.disabled) return;
    state.flipped.push(ci);
    btn.classList.add("flipped");
    btn.setAttribute("aria-pressed", "true");
    if (card.side === "ko") play(card.item);
    if (state.flipped.length < 2) return;

    const a = state.cards[state.flipped[0]], b = state.cards[state.flipped[1]];
    const btnA = app.querySelector(`.mcard[data-ci="${state.flipped[0]}"]`);
    const btnB = app.querySelector(`.mcard[data-ci="${state.flipped[1]}"]`);
    const f = $("#feedback");

    if (a.pid === b.pid && a.side !== b.side) {
      const item = a.item;
      state.flipped = [];
      state.roundMatched.add(a.pid);
      state.matchedTotal++;
      if (!state.mistakes.has(a.pid)) state.score++;
      else state.review.push({ item });
      [btnA, btnB].forEach(el => { el.classList.add("matched"); el.disabled = true; });
      f.className = "feedback";
      f.innerHTML = `<strong>✓ Match!</strong>
        <p><b lang="ko">${esc(item.ko)}</b> · <span class="rom">${esc(romH(item.rom))}</span> — ${esc(item.en)}</p>
        <button class="listen secondary" id="playAudio">▶ Hear it</button>`;
      $("#playAudio").onclick = () => play(item);
      const s = app.querySelector(".status-row span:last-child"); if (s) s.textContent = state.score + " correct";
      const t = app.querySelector(".track div"); if (t) t.style.width = (state.matchedTotal / PAIRS.length) * 100 + "%";
      if (state.roundMatched.size === state.rounds[state.r].length) {
        state.lock = true;
        $("#hintBox").hidden = true;
        $("#hintToggle").hidden = true;
        $("#next").disabled = false;
      }
    } else {
      state.lock = true;
      state.mistakes.add(a.pid);
      state.mistakes.add(b.pid);
      [btnA, btnB].forEach(el => el.classList.add("wrong"));
      f.className = "feedback wrong";
      f.innerHTML = `<strong>Not quite — flip two different cards.</strong>`;
      setTimeout(() => {
        if (!state || state.kind !== "match") return;
        [btnA, btnB].forEach(el => { if (el) { el.classList.remove("flipped", "wrong"); el.setAttribute("aria-pressed", "false"); } });
        state.flipped = [];
        state.lock = false;
      }, 900);
    }
  }

  /* ================= 🔤 Word Path ================= */
  const WP_SIZE = 4;
  const wpAdjacent = (a, b) => Math.abs(Math.floor(a / WP_SIZE) - Math.floor(b / WP_SIZE)) + Math.abs((a % WP_SIZE) - (b % WP_SIZE)) === 1;
  const wpTargetOf = item => String(item.ko).replace(/\s+/g, "");

  function startWordpath() {
    state = { kind: "wordpath", pool: shuffle(WORDPATH), i: 0, score: 0, attempts: 0, solved: false, review: [], path: [], dragging: false, lastIdx: -1, locked: false };
    questionWordpath();
  }

  function questionWordpath() {
    const { pool, i, score } = state;
    const item = pool[i];
    const target = wpTargetOf(item);
    state.path = [];
    state.attempts = 0;
    state.solved = false;
    state.locked = false;
    state.dragging = false;
    state.lastIdx = -1;

    const body = `
      <div class="status-row"><span>Word ${i + 1} of ${pool.length}</span><span>${score} correct</span></div>
      <div class="track" aria-label="Progress"><div style="width:${(i / pool.length) * 100}%"></div></div>
      <div class="prompt build-prompt wp-prompt">
        <div class="prompt-title">Connect the syllables in order</div>
        <div class="meaning">${esc(item.en)}</div>
        <p class="wp-meta">${target.length} syllables · drag across the tiles, or tap them one by one</p>
        <button class="hint-toggle" id="hintToggle" aria-expanded="false">Show hint (로마자 + English)</button>
        <div class="hint-box" id="hintBox" hidden><span class="rom">${esc(romH(item.rom))}</span> · <span>${esc(item.en)}</span></div>
      </div>
      <div class="wp-board" id="wpBoard" role="group" aria-label="Syllable tiles">
        <svg class="wp-lines" id="wpLines" aria-hidden="true"></svg>
        ${item.grid.map((sy, idx) => `<button type="button" class="wp-cell" data-idx="${idx}" lang="ko" aria-pressed="false">${esc(sy)}</button>`).join("")}
      </div>
      <div class="feedback" id="feedback" aria-live="polite"></div>
      <div class="action-row"><button class="outline" id="restart">Restart</button><button class="primary" id="next" disabled>${i === pool.length - 1 ? "See results" : "Next word"} →</button></div>`;

    screen(frame("Word Path", kickerFor("wordpath"), body, "wordpath"));
    bindCommon("wordpath");
    $("#hintToggle").onclick = () => toggleHint();
    const board = $("#wpBoard");
    board.querySelectorAll(".wp-cell").forEach(cell => {
      const idx = Number(cell.dataset.idx);
      cell.addEventListener("pointerdown", e => {
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        if (!state || state.kind !== "wordpath" || state.solved || state.locked) return;
        state.dragging = true;
        state.lastIdx = idx;
        wpPress(idx);
      });
      cell.addEventListener("click", e => {
        if (e.detail !== 0) return;            /* pointer taps are handled by pointerdown/up */
        if (!state || state.kind !== "wordpath" || state.solved || state.locked) return;
        wpPress(idx);
        wpEvaluate();
      });
    });
    board.addEventListener("pointermove", e => {
      if (!state || state.kind !== "wordpath" || !state.dragging) return;
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const cell = el && el.closest ? el.closest(".wp-cell") : null;
      if (!cell || !board.contains(cell)) return;
      const idx = Number(cell.dataset.idx);
      if (idx === state.lastIdx) return;
      state.lastIdx = idx;
      wpDragInto(idx);
    });
    wpDraw();
    requestAnimationFrame(wpDraw);
    $("#next").onclick = () => { if (state.i + 1 === state.pool.length) finishGame("wordpath"); else { state.i++; questionWordpath(); } };
  }

  function wpPress(idx) {
    if (!state || state.kind !== "wordpath" || state.solved || state.locked) return;
    const p = state.path;
    if (p.length && p[p.length - 1] === idx) { p.pop(); wpDraw(); return; }   /* tap the last tile to take it back */
    const at = p.indexOf(idx);
    if (at >= 0) { p.length = at + 1; wpDraw(); return; }                     /* tap an earlier tile to go back to it */
    if (!p.length || wpAdjacent(p[p.length - 1], idx)) { p.push(idx); wpDraw(); return; }
    p.length = 0; p.push(idx); wpDraw();                                      /* not next to the path — start again here */
  }

  function wpDragInto(idx) {
    if (!state || state.kind !== "wordpath" || state.solved || state.locked) return;
    const p = state.path;
    if (p.length >= 2 && p[p.length - 2] === idx) { p.pop(); wpDraw(); return; }   /* dragged back a step */
    if (p.includes(idx)) return;
    if (p.length >= wpTargetOf(state.pool[state.i]).length) return;               /* path is already full */
    if (!p.length || wpAdjacent(p[p.length - 1], idx)) { p.push(idx); wpDraw(); }
  }

  function wpEndDrag() {
    if (!state || state.kind !== "wordpath" || !state.dragging) return;
    state.dragging = false;
    state.lastIdx = -1;
    if (state.solved || state.locked) return;
    wpEvaluate();
  }

  function wpEvaluate() {
    if (!state || state.kind !== "wordpath" || state.solved || state.locked) return;
    const item = state.pool[state.i];
    const target = wpTargetOf(item);
    if (state.path.length < target.length) return;          /* still being built */
    const guess = state.path.map(k => item.grid[k]).join("");
    if (guess === target) { wpCorrect(item); return; }

    state.attempts++;
    state.locked = true;
    state.dragging = false;
    const board = $("#wpBoard"), f = $("#feedback");
    state.path.forEach(k => { const c = app.querySelector(`.wp-cell[data-idx="${k}"]`); if (c) c.classList.add("wrong"); });
    if (board) { board.classList.remove("shake"); void board.offsetWidth; board.classList.add("shake"); }
    if (f) { f.className = "feedback wrong"; f.innerHTML = `<strong>Not quite — check the path and try again.</strong>`; }
    setTimeout(() => {
      if (!state || state.kind !== "wordpath" || state.solved) return;
      state.path = [];
      state.locked = false;
      app.querySelectorAll(".wp-cell").forEach(c => c.classList.remove("wrong"));
      const b = $("#wpBoard"); if (b) b.classList.remove("shake");
      wpDraw();
      const fb = $("#feedback");
      if (fb && fb.classList.contains("wrong")) { fb.className = "feedback"; fb.innerHTML = ""; }
    }, 520);
  }

  function wpCorrect(item) {
    state.solved = true;
    state.locked = true;
    state.dragging = false;
    if (state.attempts === 0) state.score++;
    if (state.attempts > 0) state.review.push({ item });
    app.querySelectorAll(".wp-cell").forEach(c => {
      c.disabled = true;
      c.classList.remove("wrong", "dim");
      if (state.path.includes(Number(c.dataset.idx))) c.classList.add("done");
    });
    wpDraw();
    const f = $("#feedback");
    f.className = "feedback";
    f.innerHTML = `<strong>Correct! ✓</strong>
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
  }

  function wpDraw() {
    if (!state || state.kind !== "wordpath") return;
    const board = $("#wpBoard"), svg = $("#wpLines");
    if (!board || !svg) return;
    const cells = Array.from(board.querySelectorAll(".wp-cell"));
    if (!cells.length) return;
    const box = board.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${box.width.toFixed(1)} ${box.height.toFixed(1)}`);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    const centre = idx => {
      const r = cells[idx].getBoundingClientRect();
      return [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2];
    };
    const stroke = Math.max(8, cells[0].getBoundingClientRect().width * 0.4);
    const p = state.path;
    for (let k = 0; k + 1 < p.length; k++) {
      const [x1, y1] = centre(p[k]), [x2, y2] = centre(p[k + 1]);
      const ln = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ln.setAttribute("x1", x1.toFixed(1)); ln.setAttribute("y1", y1.toFixed(1));
      ln.setAttribute("x2", x2.toFixed(1)); ln.setAttribute("y2", y2.toFixed(1));
      ln.setAttribute("stroke-width", stroke.toFixed(1));
      svg.appendChild(ln);
    }
    const inPath = new Set(p);
    cells.forEach((c, idx) => {
      const on = inPath.has(idx);
      c.classList.toggle("on", on);
      c.classList.toggle("dim", !state.solved && p.length > 0 && !on);
      c.setAttribute("aria-pressed", String(on));
    });
  }

  window.addEventListener("pointerup", wpEndDrag);
  window.addEventListener("pointercancel", wpEndDrag);
  window.addEventListener("resize", () => { if (state && state.kind === "wordpath") wpDraw(); });

  /* ================= results ================= */
  function finishGame(kind) {
    const score = state.score;
    const total = TOTAL[kind];
    const review = state.review || [];
    const m = META[kind];
    progress[kind + "Best"] = Math.max(Number(progress[kind + "Best"]) || 0, score);
    progress[kind + "Done"] = true;
    store();
    const nextKind = GAMES.find(g => g !== kind && !progress[g + "Done"]);
    const other = nextKind ? `Try ${META[nextKind].icon} ${META[nextKind].name}` : "Back to home";
    const body = `<div class="result"><div><div class="hand">Game complete!</div><h2>${score === total ? "Excellent!" : "Nice work!"}</h2><div class="result-score">${score} / ${total}</div><p>Best: ${progress[kind + "Best"]}/${total} ✓ · saved on this device.</p></div><div class="big-check" aria-hidden="true">✓</div></div>
      ${review.length
        ? `<div class="review-list"><h3>${m.review}</h3>${review.map(r => `<div class="review-item"><strong lang="ko">${esc(r.item.ko)}</strong><p>${esc(romH(r.item.rom))} · ${esc(r.item.en)}</p></div>`).join("")}</div>`
        : `<p class="all-perfect">${m.perfect}</p>`}
      <div class="action-row"><button class="outline" id="again">Play again</button><button class="primary" id="other">${other} →</button></div>`;
    screen(frame(m.name, "Results", body, kind));
    $("#back").onclick = home;
    $("#again").onclick = () => setup(kind);
    $("#other").onclick = () => { if (nextKind) setup(nextKind); else home(); };
  }

  function bindCommon(kind) {
    $("#back").onclick = home;
    $("#restart").onclick = () => setup(kind);
  }

  $("#home").onclick = home;
  home();
})();

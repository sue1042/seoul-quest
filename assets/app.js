/* SEOUL QUEST · shared game logic for Day pages
   Games: 🎈 Balloon Pop · 🧩 Sentence Builder · 🃏 Pair Match · 🔤 Word Path
          🎁 Open the Box (Day 04 · 12) · 🎡 Spin the Wheel (Day 07) · 🃏 Flash Cards (Day 10)
   Each Day picks its games through SEOUL_QUEST.games (default: balloon + build),
   plus its 🎯 Real Seoul Mission check-list through SEOUL_QUEST.missions. */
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
  /* Bonus Wordwall-style games — Day 04 & 12 open the box, Day 07 spin the wheel, Day 10 flash cards */
  const OPENBOX = (D.openbox || (WORDS.length ? WORDS : PAIRS)).slice(0, 12);
  const WHEEL = (D.wheel || (WORDS.length ? WORDS : PAIRS)).slice(0, 12);
  const FLASHCARDS = (D.flashcards || WORDS).slice(0, 12);
  const WHEEL_GOAL = 3;
  const MISSIONS = D.missions || [];
  const ALL_ITEMS = [...WORDS, ...SENTENCES, ...PAIRS];
  const TOTAL = { balloon: WORDS.length, build: SENTENCES.length, match: PAIRS.length, wordpath: WORDPATH.length, openbox: OPENBOX.length, wheel: WHEEL_GOAL, flashcards: FLASHCARDS.length };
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
    },
    openbox: {
      name: "Open the Box", icon: "🎁", unit: "boxes",
      tileTitle: "Open the mystery boxes",
      tileText: "Tap a numbered box to reveal a word: Korean, audio, romanisation and English.",
      setupHand: "Open the boxes",
      sideTitle: "Open & listen",
      sideText: "Tap a numbered box, hear the Korean, and read what is inside.",
      review: "Words to review",
      perfect: "All boxes opened! 🎁"
    },
    wheel: {
      name: "Spin the Wheel", icon: "🎡", unit: "spins",
      tileTitle: "Spin the wheel",
      tileText: "Spin the pastel wheel and win a Korean word — hear it and read its meaning.",
      setupHand: "Spin & win",
      sideTitle: "Spin & listen",
      sideText: "Give the wheel a spin, then listen to the word it lands on.",
      review: "Words to review",
      perfect: "Three spins done! 🎡"
    },
    flashcards: {
      name: "Flash Cards", icon: "🃏", unit: "cards",
      tileTitle: "Flip the flash cards",
      tileText: "Read the Korean, tap the card to flip, and check the romanisation and English.",
      setupHand: "Flip & check",
      sideTitle: "Flip & remember",
      sideText: "Tap a card to flip it over, then mark the cards you know.",
      review: "Cards to review",
      perfect: "Perfect run — you know every card! 🃏"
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
            : kind === "wordpath"
              ? `${NUM[n] || n} Day ${D.day} words from your book. Read the meaning, then drag across neighbouring tiles — or tap them one by one — to spell the Korean word.`
              : kind === "openbox"
                ? `${NUM[OPENBOX.length] || OPENBOX.length} Day ${D.day} words from your book. Tap a numbered box to reveal a word: hear it, then read the romanisation and English.`
                : kind === "wheel"
                  ? `${NUM[WHEEL.length] || WHEEL.length} Day ${D.day} words from your book. Spin the wheel to win a word, listen to it, then read the romanisation and English. Three spins complete the game.`
                  : `${NUM[FLASHCARDS.length] || FLASHCARDS.length} Day ${D.day} cards from your book. Read the Korean, tap the card to flip it over, then check the romanisation and English. Mark each card you know.`,
      noteTitle: kind === "balloon"
        ? `${n} words from your Day ${D.day} book`
        : kind === "build"
          ? `${n} sentences from your Day ${D.day} book`
          : kind === "match"
            ? `${n} pairs from your Day ${D.day} book`
            : kind === "wordpath"
              ? `${n} words from your Day ${D.day} book`
              : kind === "openbox"
                ? `${OPENBOX.length} words from your Day ${D.day} book`
                : kind === "wheel"
                  ? `${WHEEL.length} words from your Day ${D.day} book`
                  : `${FLASHCARDS.length} cards from your Day ${D.day} book`,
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
        <div><b>${allDone ? "Day " + D.day + " complete ✓" : "Day " + D.day + " progress"}</b><p>Complete each game to mark it done ✓. Best scores and mission checks stay on this device.</p></div>
        <div class="score-chips">
          ${GAMES.map(g => {
            const m = META[g], done = !!p[g + "Done"], best = p[g + "Best"];
            return `<span class="score-chip ${done ? "ok" : ""}">${m.icon} ${done ? "Best: " + best + "/" + TOTAL[g] + " ✓" : "Not played yet"}</span>`;
          }).join("")}
        </div>
      </section>
      ${missionCard()}`);
    app.querySelectorAll("[data-game]").forEach(b => { b.onclick = () => setup(b.dataset.game); });
    bindMissions();
  }

  /* ---------- 🎯 Real Seoul Mission (saved in localStorage as sq-dXX-mission-v1) ---------- */
  const MISSION_KEY = "sq-d" + D.day + "-mission-v1";
  let missionState = [];
  try { missionState = JSON.parse(localStorage.getItem(MISSION_KEY) || "[]"); } catch (e) {}
  if (!Array.isArray(missionState)) missionState = [];
  const findItem = id => ALL_ITEMS.find(it => Number(it.id) === Number(id));

  function missionCard() {
    if (!MISSIONS.length) return "";
    return `<section class="mission-card" id="missionCard" aria-label="Real Seoul Mission">
      <div class="mission-head">
        <div>
          <div class="eyebrow">Day ${D.day} · Real Seoul Mission</div>
          <h3>🎯 Real Seoul Mission</h3>
        </div>
        <span class="mission-count" id="missionCount"></span>
      </div>
      <ul class="mission-list">
        ${MISSIONS.map((m, i) => {
          const ai = m.audioId != null ? findItem(m.audioId) : null;
          return `<li class="mission-item" data-m="${i}">
            <button type="button" class="mission-check" role="checkbox" aria-checked="false" data-m="${i}" aria-label="Mark mission ${i + 1} done"><span aria-hidden="true">✓</span></button>
            <div class="mission-body" data-toggle="${i}">${esc(m.text)}</div>
            ${ai ? `<button type="button" class="mission-listen" data-listen="${i}" aria-label="Play Korean for mission ${i + 1}" title="${esc(ai.ko)}">▶</button>` : ""}
          </li>`;
        }).join("")}
      </ul>
      <div class="audio-status" role="status" data-audio-status></div>
    </section>`;
  }

  function saveMissions() { try { localStorage.setItem(MISSION_KEY, JSON.stringify(missionState)); } catch (e) {} }

  function syncMissions() {
    if (!MISSIONS.length) return;
    app.querySelectorAll(".mission-item").forEach(li => {
      const i = Number(li.dataset.m);
      const on = !!missionState[i];
      li.classList.toggle("done", on);
      const c = li.querySelector(".mission-check");
      if (c) c.setAttribute("aria-checked", String(on));
    });
    const done = MISSIONS.filter((_, i) => !!missionState[i]).length;
    const card = $("#missionCard");
    if (card) card.classList.toggle("complete", done === MISSIONS.length);
    const mc = $("#missionCount");
    if (mc) mc.textContent = done + "/" + MISSIONS.length + " done" + (done === MISSIONS.length ? " ✓" : "");
  }

  function bindMissions() {
    if (!MISSIONS.length) return;
    app.querySelectorAll(".mission-check, .mission-body").forEach(el => {
      el.onclick = () => {
        const i = Number(el.dataset.m != null ? el.dataset.m : el.dataset.toggle);
        missionState[i] = !missionState[i];
        saveMissions();
        syncMissions();
      };
    });
    app.querySelectorAll("[data-listen]").forEach(btn => {
      btn.onclick = () => {
        const m = MISSIONS[Number(btn.dataset.listen)];
        const ai = m && m.audioId != null ? findItem(m.audioId) : null;
        if (ai) play(ai);
      };
    });
    syncMissions();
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
    } else if (kind === "wordpath") {
      screen(frame("Word Path", kickerFor("wordpath"), `
        <div class="setup">
          <div class="hand">${esc(m.setupHand)}</div>
          <p>${esc(cp.setupText)}</p>
          <div class="prompt cash"><b>${esc(cp.noteTitle)}</b><p>${esc(cp.noteText)}</p></div>
          <button class="primary" id="start">Start game →</button>
        </div>`, "wordpath"));
    } else {
      screen(frame(m.name, kickerFor(kind), `
        <div class="setup">
          <div class="hand">${esc(m.setupHand)}</div>
          <p>${esc(cp.setupText)}</p>
          <div class="prompt cash"><b>${esc(cp.noteTitle)}</b><p>${esc(cp.noteText)}</p></div>
          <button class="primary" id="start">Start game →</button>
        </div>`, kind));
    }
    $("#back").onclick = home;
    $("#start").onclick = () => start(kind);
  }
  function start(kind) {
    if (kind === "balloon") startBalloon();
    else if (kind === "build") startBuild();
    else if (kind === "match") startMatch();
    else if (kind === "wordpath") startWordpath();
    else if (kind === "openbox") startOpenbox();
    else if (kind === "wheel") startWheel();
    else if (kind === "flashcards") startFlashcards();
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

  /* ================= 🎁 Open the Box (Day 04 · Day 12) ================= */
  function startOpenbox() {
    state = { kind: "openbox", items: shuffle(OPENBOX), opened: new Set(), current: -1, score: 0, review: [] };
    questionOpenbox();
  }

  function questionOpenbox() {
    const items = state.items;
    const body = `
      <div class="status-row"><span>Boxes opened <b id="obCount">0</b> of ${items.length}</span><span id="obHint">Tap a box to open it</span></div>
      <div class="track" aria-label="Progress"><div id="obTrack" style="width:0%"></div></div>
      <div class="ob-grid" id="obGrid" role="group" aria-label="Mystery boxes">
        ${items.map((it, i) => `<button type="button" class="obox" data-i="${i}" aria-label="Open box ${i + 1}"><span class="obox-inner"><span class="obox-num">${i + 1}</span></span></button>`).join("")}
      </div>
      <div class="ob-stage" id="obStage" aria-live="polite"></div>
      <div class="action-row"><button class="outline" id="restart">Restart</button><button class="primary" id="next" disabled>Done ✓</button></div>`;

    screen(frame("Open the Box", kickerFor("openbox"), body, "openbox"));
    bindCommon("openbox");
    app.querySelectorAll(".obox").forEach(b => { b.onclick = () => openBox(Number(b.dataset.i)); });
    $("#next").onclick = () => {
      state.score = state.items.length;
      state.review = [];
      finishGame("openbox");
    };
  }

  function openBox(i) {
    if (!state || state.kind !== "openbox") return;
    const it = state.items[i];
    const btn = app.querySelector(`.obox[data-i="${i}"]`);
    if (!it || !btn) return;
    const first = !state.opened.has(i);
    if (first) {
      state.opened.add(i);
      btn.classList.add("opened");
      btn.innerHTML = `<span class="obox-inner"><span class="obox-ko" lang="ko">${esc(it.ko)}</span></span>`;
      btn.setAttribute("aria-label", `Box ${i + 1}, opened: ${it.ko}`);
    }
    btn.classList.remove("pop");
    void btn.offsetWidth;
    btn.classList.add("pop");
    state.current = i;
    app.querySelectorAll(".obox").forEach(b => b.classList.toggle("current", b === btn));
    const count = $("#obCount"); if (count) count.textContent = state.opened.size;
    const tr = $("#obTrack"); if (tr) tr.style.width = (state.opened.size / state.items.length) * 100 + "%";
    const allOpen = state.opened.size === state.items.length;
    const hint = $("#obHint"); if (hint) hint.textContent = allOpen ? "All boxes opened ✓" : "Tap a box to open it";
    const next = $("#next"); if (next) next.disabled = !allOpen;
    const stage = $("#obStage");
    if (stage) {
      stage.innerHTML = `<div class="ob-card" role="status">
        <div class="ob-badge">Box ${i + 1}</div>
        <div class="ob-ko" lang="ko">${esc(it.ko)}</div>
        <button class="listen" id="obPlay">▶ Hear it</button>
        <div class="ob-rom"><span class="rom">${esc(romH(it.rom))}</span></div>
        <div class="ob-en">${esc(it.en)}</div>
        <div class="audio-status" role="status" data-audio-status></div>
      </div>`;
      const pb = $("#obPlay");
      if (pb) pb.onclick = () => play(it);
    }
    play(it);
  }

  /* ================= 🎡 Spin the Wheel (Day 07) ================= */
  const WHEEL_COLORS = ["#e3e9d0", "#f5d582", "#e8e1ee", "#f6cfdc", "#cfe8e4", "#f9e7bf"];
  const WHEEL_SPIN_MS = 3600;

  function wheelSvgMarkup(items) {
    const n = items.length, seg = 360 / n, R = 190, C = 200;
    const pol = (deg, r) => { const a = (deg * Math.PI) / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
    let s = `<circle cx="${C}" cy="${C}" r="${R}" fill="#fffdf8"/>`;
    items.forEach((it, i) => {
      const a0 = -90 + i * seg, a1 = a0 + seg;
      const [x0, y0] = pol(a0, R), [x1, y1] = pol(a1, R);
      s += `<path d="M${C} ${C} L${x0.toFixed(2)} ${y0.toFixed(2)} A${R} ${R} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z" fill="${WHEEL_COLORS[i % WHEEL_COLORS.length]}" stroke="#fffdf8" stroke-width="2.5"/>`;
      const mid = a0 + seg / 2;
      const [tx, ty] = pol(mid, R * 0.68);
      const rot = Math.cos((mid * Math.PI) / 180) >= 0 ? mid : mid + 180;
      const len = String(it.ko).replace(/\s+/g, "").length;
      const fs = len >= 5 ? 12.5 : len === 4 ? 13.5 : 15;
      s += `<text x="${tx.toFixed(2)}" y="${ty.toFixed(2)}" transform="rotate(${rot.toFixed(2)} ${tx.toFixed(2)} ${ty.toFixed(2)})" text-anchor="middle" dominant-baseline="central" font-size="${fs}" font-weight="700" fill="#272629" font-family="Nunito, 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">${esc(it.ko)}</text>`;
    });
    s += `<circle cx="${C}" cy="${C}" r="${R}" fill="none" stroke="#c9c0c7" stroke-width="3"/><circle cx="${C}" cy="${C}" r="${R - 5}" fill="none" stroke="#fff" stroke-width="3"/>`;
    return s;
  }

  function startWheel() {
    state = { kind: "wheel", items: WHEEL, rotation: 0, spins: 0, used: new Set(), spinning: false, current: null, score: 0, review: [], token: 0 };
    const body = `
      <div class="status-row"><span>Spins <b id="whSpins">0</b> / ${WHEEL_GOAL}</span><span id="whHint">Tap SPIN! to win a word</span></div>
      <div class="track" aria-label="Progress"><div id="whTrack" style="width:0%"></div></div>
      <div class="wheel-area">
        <div class="wheel-wrap">
          <div class="wheel-pointer" aria-hidden="true"></div>
          <svg class="wheel-svg" id="wheelSvg" viewBox="0 0 400 400" role="img" aria-label="Word wheel with ${state.items.length} Korean words">${wheelSvgMarkup(state.items)}</svg>
          <div class="wheel-hub" aria-hidden="true">🎯</div>
        </div>
        <button class="primary spin-btn" id="spinBtn">SPIN!</button>
      </div>
      <div class="wheel-result" id="wheelResult" hidden></div>
      <div class="audio-status" role="status" data-audio-status></div>
      <div class="action-row"><button class="outline" id="restart">Restart</button><button class="primary" id="next" disabled>Done ✓</button></div>`;

    screen(frame("Spin the Wheel", kickerFor("wheel"), body, "wheel"));
    bindCommon("wheel");
    $("#spinBtn").onclick = spinWheel;
    $("#next").onclick = () => {
      state.score = Math.min(state.spins, WHEEL_GOAL);
      state.review = [];
      finishGame("wheel");
    };
  }

  function spinWheel() {
    if (!state || state.kind !== "wheel" || state.spinning) return;
    const items = state.items, n = items.length, seg = 360 / n;
    let pool = items.map((_, i) => i).filter(i => !state.used.has(i));
    if (!pool.length) { state.used.clear(); pool = items.map((_, i) => i); }
    const pick = pool[Math.floor(Math.random() * pool.length)];
    state.used.add(pick);
    state.current = items[pick];
    state.spins++;
    state.spinning = true;
    const token = ++state.token;
    const svg = $("#wheelSvg"), btn = $("#spinBtn");
    if (!svg) return;
    const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const r0 = ((state.rotation % 360) + 360) % 360;
    const want = ((360 - (pick * seg + seg / 2)) % 360 + 360) % 360;
    const delta = (want - r0 + 360) % 360;
    const jitter = (Math.random() - 0.5) * seg * 0.5;     /* land inside the segment, not dead centre */
    const target = state.rotation + 5 * 360 + delta + jitter;
    state.rotation = target;
    if (btn) { btn.disabled = true; btn.textContent = "Spinning…"; }
    const hint = $("#whHint"); if (hint) hint.textContent = "Spinning…";
    const next = $("#next"); if (next) next.disabled = true;
    if (reduce) {
      svg.style.transition = "none";
      svg.style.transform = `rotate(${target}deg)`;
      setTimeout(() => finishSpin(token), 80);
    } else {
      svg.style.transition = `transform ${WHEEL_SPIN_MS}ms cubic-bezier(.14,.72,.16,1)`;
      svg.style.transform = `rotate(${target}deg)`;
      const onEnd = e => { if (e.propertyName === "transform") { svg.removeEventListener("transitionend", onEnd); finishSpin(token); } };
      svg.addEventListener("transitionend", onEnd);
      setTimeout(() => { svg.removeEventListener("transitionend", onEnd); finishSpin(token); }, WHEEL_SPIN_MS + 350);
    }
  }

  function finishSpin(token) {
    if (!state || state.kind !== "wheel" || token !== state.token || !state.spinning) return;
    state.spinning = false;
    const it = state.current;
    const btn = $("#spinBtn"); if (btn) { btn.disabled = false; btn.textContent = "SPIN!"; }
    const spinsEl = $("#whSpins"); if (spinsEl) spinsEl.textContent = state.spins;
    const tr = $("#whTrack"); if (tr) tr.style.width = (Math.min(state.spins, WHEEL_GOAL) / WHEEL_GOAL) * 100 + "%";
    const done = state.spins >= WHEEL_GOAL;
    const hint = $("#whHint"); if (hint) hint.textContent = done ? "Ready — tap Done ✓ or keep spinning" : "Tap SPIN! to win a word";
    const next = $("#next"); if (next) next.disabled = !done;
    const box = $("#wheelResult");
    if (box && it) {
      box.hidden = false;
      box.innerHTML = `<div class="ob-badge">Spin ${state.spins} · You got</div>
        <div class="ob-ko" lang="ko">${esc(it.ko)}</div>
        <button class="listen" id="wrPlay">▶ Hear it</button>
        <div class="ob-rom"><span class="rom">${esc(romH(it.rom))}</span></div>
        <div class="ob-en">${esc(it.en)}</div>`;
      const pb = $("#wrPlay"); if (pb) pb.onclick = () => play(it);
      box.classList.remove("pop"); void box.offsetWidth; box.classList.add("pop");
    }
    if (it) play(it);
  }

  /* ================= 🃏 Flash Cards (Day 10) ================= */
  function startFlashcards() {
    state = { kind: "flashcards", items: shuffle(FLASHCARDS), idx: 0, known: new Set(), seen: new Set(), flipped: false, score: 0, review: [] };
    questionFlashcards();
  }

  function questionFlashcards() {
    const { items, idx, known, seen } = state;
    const it = items[idx];
    const isKnown = known.has(it.id);
    const body = `
      <div class="status-row"><span>Card ${idx + 1} of ${items.length}</span><span><b id="fcKnown">${known.size}</b> known ✓</span></div>
      <div class="track" aria-label="Progress"><div id="fcTrack" style="width:${(seen.size / items.length) * 100}%"></div></div>
      <div class="fc-stage">
        <div class="fc-card" id="fcCard" role="button" tabindex="0" aria-pressed="false" aria-label="Flash card: tap to flip">
          <div class="fc-face fc-front">
            <span class="fc-tag">Korean</span>
            <span class="fc-ko" lang="ko">${esc(it.ko)}</span>
            <button type="button" class="fc-listen" id="fcListen">▶ Hear it</button>
            <span class="fc-tip">Tap the card to flip</span>
          </div>
          <div class="fc-face fc-back">
            <span class="fc-tag">Romanisation &amp; English</span>
            <span class="fc-rom rom">${esc(romH(it.rom))}</span>
            <span class="fc-en">${esc(it.en)}</span>
            <span class="fc-tip">Tap the card to see the Korean again</span>
          </div>
        </div>
      </div>
      <div class="fc-bar">
        <button class="outline" id="fcPrev" ${idx === 0 ? "disabled" : ""}>← Prev</button>
        <button class="outline fc-know${isKnown ? " known" : ""}" id="fcKnow" aria-pressed="${isKnown}">I know it ✓</button>
        <button class="outline" id="fcNext" ${idx === items.length - 1 ? "disabled" : ""}>Next →</button>
      </div>
      <div class="feedback" id="feedback" aria-live="polite"></div>
      <div class="audio-status" role="status" data-audio-status></div>
      <div class="action-row"><button class="outline" id="restart">Restart</button><button class="primary" id="next" ${seen.size === items.length ? "" : "disabled"}>Done ✓</button></div>`;

    screen(frame("Flash Cards", kickerFor("flashcards"), body, "flashcards"));
    bindCommon("flashcards");
    const card = $("#fcCard");
    card.onclick = e => { if (e.target.closest("#fcListen")) return; flipFlashcard(); };
    card.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flipFlashcard(); } };
    $("#fcListen").onclick = e => { e.stopPropagation(); play(it); };
    $("#fcPrev").onclick = () => { if (state.idx > 0) { state.idx--; state.flipped = false; questionFlashcards(); } };
    $("#fcNext").onclick = () => { if (state.idx < state.items.length - 1) { state.idx++; state.flipped = false; questionFlashcards(); } };
    $("#fcKnow").onclick = () => toggleKnown(it);
    $("#next").onclick = () => {
      state.score = state.known.size;
      state.review = state.items.filter(x => !state.known.has(x.id)).map(x => ({ item: x }));
      finishGame("flashcards");
    };
    if (seen.size === items.length) syncFlashcards();
  }

  function flipFlashcard() {
    if (!state || state.kind !== "flashcards") return;
    const card = $("#fcCard"); if (!card) return;
    const it = state.items[state.idx];
    if (state.flipped) {
      state.flipped = false;
      card.classList.remove("flipped");
      card.setAttribute("aria-pressed", "false");
      return;
    }
    state.flipped = true;
    state.seen.add(it.id);
    card.classList.add("flipped");
    card.setAttribute("aria-pressed", "true");
    syncFlashcards();
  }

  function toggleKnown(it) {
    if (!state || state.kind !== "flashcards") return;
    if (state.known.has(it.id)) state.known.delete(it.id);
    else { state.known.add(it.id); state.seen.add(it.id); }
    const btn = $("#fcKnow");
    if (btn) { const on = state.known.has(it.id); btn.classList.toggle("known", on); btn.setAttribute("aria-pressed", String(on)); }
    syncFlashcards();
  }

  function syncFlashcards() {
    if (!state || state.kind !== "flashcards") return;
    const total = state.items.length;
    const k = $("#fcKnown"); if (k) k.textContent = state.known.size;
    const t = $("#fcTrack"); if (t) t.style.width = (state.seen.size / total) * 100 + "%";
    const d = $("#next"); if (d) d.disabled = state.seen.size < total;
    const f = $("#feedback");
    if (f) {
      if (state.seen.size === total) { f.className = "feedback"; f.innerHTML = `<strong>All cards seen ✓</strong><p>Tap “Done ✓” to finish — or keep reviewing.</p>`; }
      else { f.className = "feedback"; f.innerHTML = ""; }
    }
  }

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

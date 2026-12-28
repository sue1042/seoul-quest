/* SEOUL QUEST · shared game logic for Day pages
   Games (one round = 5–6 items): 🎈 Balloon Pop (6) · 🧩 Sentence Builder (5) · 🎧 Quick Listen (5)
          ⭕❌ Speed O/X (6) · 🔗 Picture Connect (5) · 🔤 Word Path (5) · 🎡 Spin the Wheel (3 spins)
   Each Day picks its games through SEOUL_QUEST.games (default: balloon + build),
   plus its 🎯 Real Seoul Mission check-list through SEOUL_QUEST.missions. */
"use strict";
(function () {
  const D = window.SEOUL_QUEST;
  const $ = s => document.querySelector(s);
  const app = $("#app");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = a => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };

  /* One deck per game: each round deals 5–6 items and the “Next” button deals what is left,
     then a fresh shuffle of the whole Day pool starts over. */
  const decks = {};
  function resetDeck(kind) { delete decks[kind]; }
  function drawRound(kind, pool) {
    if (!pool || !pool.length) return [];
    const size = Math.min(ROUND_SIZE[kind] || pool.length, pool.length);
    let deck = decks[kind] || [];
    if (deck.length < size) {
      const inDeck = new Set(deck.map(x => x.id));
      deck = deck.concat(shuffle(pool.filter(x => !inDeck.has(x.id))));
      if (deck.length < size) deck = deck.concat(shuffle(pool));
    }
    const round = deck.slice(0, size);
    decks[kind] = deck.slice(size);
    return round;
  }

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
    samgakgimbap: "sam-gak-gim-bap",
    donggeurangttaeng: "dong-geu-rang-ttaeng",
    basakhaeyo: "ba-sak-hae-yo",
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
    byeongwon: "byeong-won",
    yeogwon: "yeo-gwon",
    jeonhwa: "jeon-hwa",
    ireobeoryeosseoyo: "i-reo-beo-ryeo-sseo-yo",
    meseukkeowoyo: "me-seuk-kkeo-wo-yo",
    yeohaengja: "yeo-haeng-ja",
    jeungsangi: "jeung-sang-i",
    jumunbeonho: "ju-mun-beon-ho",
    deungsanno: "deung-san-no",
    yeogwoneul: "yeo-gwon-eul"
  };
  const romH = rom => String(rom).replace(/[A-Za-z]+/g, w => HYPH[w] || w);

  /* Every Day page is read from assets/dayNN.js — ignore any game this build no longer offers. */
  const KNOWN_GAMES = new Set(["balloon", "build", "listen", "ox", "connect", "wordpath", "wheel"]);
  const GAMES = (D.games && D.games.length ? D.games : ["balloon", "build"]).filter(g => KNOWN_GAMES.has(g)).slice(0, 3);
  const WORDS = D.words || [];
  const SENTENCES = D.sentences || [];
  const PAIRS = D.pairs || [];
  const WORDPATH = D.wordpath || [];
  /* Word pool for Quick Listen, Speed O/X and Picture Connect — reuses the mp3 clips already recorded for each Day. */
  const VOCAB = (WORDS.length ? WORDS : PAIRS).slice(0, 12);
  /* Picture Connect can use its own dedicated word list (Day 05: 5 words with custom illustrations). */
  const CONNECT_WORDS = (D.connectWords && D.connectWords.length ? D.connectWords : VOCAB);
  const WHEEL = (WORDS.length ? WORDS : PAIRS).slice(0, 12);
  const WHEEL_GOAL = 3;
  const MISSIONS = D.missions || [];
  const ALL_ITEMS = [...WORDS, ...SENTENCES, ...PAIRS];
  /* One round is 5–6 items (the wheel keeps its 3 spins). Progress, scores and bests are per round. */
  const ROUND_SIZE = { balloon: 6, build: 5, listen: 5, ox: 6, connect: 5, wordpath: 5, wheel: WHEEL_GOAL };
  const TOTAL = { balloon: 6, build: 5, listen: 5, ox: 6, connect: 5, wordpath: 5, wheel: WHEEL_GOAL };
  const HAS_NEXT_ROUND = new Set(["balloon", "build", "listen", "ox", "connect", "wordpath"]);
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
    listen: {
      name: "Quick Listen", icon: "🎧", unit: "questions",
      tileTitle: "Listen and pick the meaning",
      tileText: "Hear the Korean word with no text, then choose the right English meaning from three choices.",
      setupHand: "Listen closely",
      sideTitle: "Listen & choose",
      sideText: "Hear the Korean word — no Hangul until you answer — then pick its English meaning.",
      review: "Words to review",
      perfect: "Perfect run — every word heard on the first try! 🎧"
    },
    ox: {
      name: "Speed O/X", icon: "⭕❌", unit: "questions",
      tileTitle: "True or false — fast!",
      tileText: "Read the Korean word and its meaning. Right or wrong? Tap ⭕ 맞다 or ❌ 틀리다.",
      setupHand: "True or false?",
      sideTitle: "Think fast",
      sideText: "Check the Korean word against the English meaning, then tap ⭕ 맞다 or ❌ 틀리다.",
      review: "Words to review",
      perfect: "Perfect run — every call was right! ⭕❌"
    },
    connect: {
      name: "Picture Connect", icon: "🔗", unit: "pairs",
      tileTitle: "Connect the pictures to the words",
      tileText: "Tap a picture, then tap the Korean word that matches it — a coloured line connects them.",
      setupHand: "Connect picture & word",
      sideTitle: "Match & connect",
      sideText: "Tap a picture on the left and its Korean word on the right — a green line locks them together.",
      review: "Words to review",
      perfect: "Perfect run — every picture connected on the first try! 🔗"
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
    wheel: {
      name: "Spin the Wheel", icon: "🎡", unit: "spins",
      tileTitle: "Spin the wheel",
      tileText: "Spin the pastel wheel and win a Korean word — hear it and read its meaning.",
      setupHand: "Spin & win",
      sideTitle: "Spin & listen",
      sideText: "Give the wheel a spin, then listen to the word it lands on.",
      review: "Words to review",
      perfect: "Three spins done! 🎡"
    }
  };
  const COPY = D.copy || {};
  function copyFor(kind) {
    const m = META[kind];
    const def = {
      sideText: m.sideText,
      setupText: kind === "balloon"
        ? `Six Day ${D.day} words this round. Listen to the word or read the meaning, then pop the right balloon.`
        : kind === "build"
          ? `Five Day ${D.day} sentences this round. Read the situation, then tap the word blocks in order to finish the sentence.`
          : kind === "listen"
            ? `Five Day ${D.day} words this round. Listen to the Korean — no text — then choose the right English meaning from three choices.`
            : kind === "ox"
              ? `Six Day ${D.day} quick checks this round. Read the Korean word and the meaning, then tap ⭕ 맞다 or ❌ 틀리다.`
              : kind === "connect"
                ? `Five Day ${D.day} pictures this round. Tap a picture, then tap the Korean word that matches it to draw a line between them.`
                : kind === "wordpath"
                  ? `Five Day ${D.day} words this round. Read the meaning, then drag across neighbouring tiles — or tap them one by one — to spell the Korean word.`
                  : `${NUM[WHEEL.length] || WHEEL.length} Day ${D.day} words on the wheel. Spin to win a word, listen to it, then read the romanisation and English. Three spins complete the game.`,
      noteTitle: kind === "balloon"
        ? `6 words per round from your Day ${D.day} book`
        : kind === "build"
          ? `5 sentences per round from your Day ${D.day} book`
          : kind === "listen"
            ? `5 words per round from your Day ${D.day} book`
            : kind === "ox"
              ? `6 quick checks per round from your Day ${D.day} book`
              : kind === "connect"
                ? `5 pictures per round from your Day ${D.day} book`
                : kind === "wordpath"
                  ? `5 words per round from your Day ${D.day} book`
                  : `${WHEEL.length} words on the wheel from your Day ${D.day} book`,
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
    const audio = new Audio(D.audioPrefix + String(item.id).padStart(3, "0") + ".mp3" + (D.audioVersion ? "?v=" + D.audioVersion : ""));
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

  /* ---------- tiny sound effects (WebAudio chime — no extra files) ---------- */
  let sfxCtx = null;
  function sfx(ok) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!sfxCtx) sfxCtx = new AC();
      if (sfxCtx.state === "suspended") sfxCtx.resume();
      const t = sfxCtx.currentTime;
      const notes = ok ? [[660, 0], [880, 0.09], [1320, 0.18]] : [[220, 0], [165, 0.12]];
      notes.forEach(([f, d]) => {
        const o = sfxCtx.createOscillator(), g = sfxCtx.createGain();
        o.type = ok ? "sine" : "triangle";
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t + d);
        g.gain.exponentialRampToValueAtTime(ok ? 0.12 : 0.08, t + d + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d + (ok ? 0.18 : 0.16));
        o.connect(g); g.connect(sfxCtx.destination);
        o.start(t + d); o.stop(t + d + 0.26);
      });
    } catch (e) {}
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
  function start(kind, items) {
    if (kind === "balloon") startBalloon(items);
    else if (kind === "build") startBuild(items);
    else if (kind === "wordpath") startWordpath(items);
    else if (kind === "listen") startListen(items);
    else if (kind === "ox") startOx(items);
    else if (kind === "connect") startConnect(items);
    else if (kind === "wheel") startWheel();
  }

  /* ================= 🎈 Balloon Pop ================= */
  function startBalloon(items) {
    const round = items && items.length ? items : drawRound("balloon", WORDS);
    const pool = round.map((w, i) => ({ item: w, type: selectedMode === "mixed" ? (i % 2 === 0 ? "listen" : "meaning") : selectedMode }));
    state = { kind: "balloon", pool, roundItems: round, i: 0, score: 0, attempts: 0, solved: false, review: [] };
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
  function startBuild(items) {
    const round = items && items.length ? items : drawRound("build", SENTENCES);
    state = { kind: "build", pool: round, roundItems: round, i: 0, score: 0, attempts: 0, solved: false, review: [], blocks: [], order: [], placed: [], wrongFlash: false };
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

  /* ================= 🎧 Quick Listen (5 questions) ================= */
  function startListen(items) {
    const round = items && items.length ? items : drawRound("listen", VOCAB);
    state = { kind: "listen", pool: round, roundItems: round, i: 0, score: 0, answered: false, review: [] };
    questionListen();
  }

  function questionListen() {
    const { pool, i, score } = state;
    const item = pool[i];
    const distractors = shuffle(VOCAB.filter(w => w.id !== item.id && w.en !== item.en)).slice(0, 2);
    state.choices = shuffle([item, ...distractors]);
    state.answered = false;

    const body = `
      <div class="status-row"><span>Question ${i + 1} of ${pool.length}</span><span>${score} correct</span></div>
      <div class="track" aria-label="Progress"><div style="width:${(i / pool.length) * 100}%"></div></div>
      <div class="prompt listen-prompt">
        <div class="prompt-title">🎧 Listen and choose the meaning</div>
        <div class="listen-stage">
          <button class="listen-big" id="playTarget" aria-label="Play the Korean again"><span class="lb-icon" aria-hidden="true">▶</span><span>Listen again</span></button>
          <div class="audio-status" role="status" data-audio-status></div>
        </div>
        <button class="hint-toggle" id="hintToggle" aria-expanded="false">Show hint (한글 + 로마자)</button>
        <div class="hint-box" id="hintBox" hidden><b lang="ko">${esc(item.ko)}</b> · <span class="rom">${esc(romH(item.rom))}</span></div>
      </div>
      <div class="choice-list" id="choiceList" role="group" aria-label="Choose the meaning">
        ${state.choices.map(w => `<button class="choice" data-id="${w.id}">${esc(w.en)}</button>`).join("")}
      </div>
      <div class="feedback" id="feedback" aria-live="polite"></div>
      <div class="action-row"><button class="outline" id="restart">Restart</button><button class="primary" id="next" disabled>${i === pool.length - 1 ? "See results" : "Next question"} →</button></div>`;

    screen(frame("Quick Listen", kickerFor("listen"), body, "listen"));
    bindCommon("listen");
    $("#playTarget").onclick = () => play(item);
    $("#hintToggle").onclick = () => toggleHint();
    app.querySelectorAll(".choice").forEach(b => { b.onclick = () => chooseListen(Number(b.dataset.id), b); });
    $("#next").onclick = () => { if (state.i + 1 === state.pool.length) finishGame("listen"); else { state.i++; questionListen(); } };
    play(item);          /* the Korean is heard first — no Hangul or romanisation on screen */
  }

  function chooseListen(id, btn) {
    if (!state || state.kind !== "listen" || state.answered) return;
    state.answered = true;
    const item = state.pool[state.i];
    const ok = id === item.id;
    const f = $("#feedback");
    app.querySelectorAll(".choice").forEach(b => {
      b.disabled = true;
      if (Number(b.dataset.id) === item.id) b.classList.add("correct");
    });
    if (ok) {
      state.score++;
      sfx(true);
      f.className = "feedback";
      f.innerHTML = `<strong>✓ Correct!</strong>
        <p><b lang="ko">${esc(item.ko)}</b> · <span class="rom">${esc(romH(item.rom))}</span> — ${esc(item.en)}</p>
        <button class="listen secondary" id="playAudio">▶ Hear it again</button>
        <div class="audio-status" role="status" data-audio-status></div>`;
    } else {
      btn.classList.add("wrong");
      state.review.push({ item });
      sfx(false);
      f.className = "feedback wrong";
      f.innerHTML = `<strong>Not quite — the answer is “${esc(item.en)}”.</strong>
        <p><b lang="ko">${esc(item.ko)}</b> · <span class="rom">${esc(romH(item.rom))}</span></p>
        <button class="listen secondary" id="playAudio">▶ Hear it again</button>
        <div class="audio-status" role="status" data-audio-status></div>`;
    }
    const pa = $("#playAudio"); if (pa) pa.onclick = () => play(item);
    $("#hintBox").hidden = true;
    $("#hintToggle").hidden = true;
    $("#next").disabled = false;
    const s = app.querySelector(".status-row span:last-child"); if (s) s.textContent = state.score + " correct";
    const t = app.querySelector(".track div"); if (t) t.style.width = ((state.i + 1) / state.pool.length) * 100 + "%";
  }

  /* ================= ⭕❌ Speed O/X (6 questions) ================= */
  function startOx(items) {
    const round = items && items.length ? items : drawRound("ox", VOCAB);
    /* Half true, half false (3 of each in a 6-question round). */
    const flags = shuffle(round.map((_, k) => k % 2 === 0));
    const pool = round.map((item, k) => {
      let isTrue = flags[k];
      const others = VOCAB.filter(w => w.id !== item.id && w.en !== item.en);
      if (!others.length) isTrue = true;
      const shown = isTrue ? item : others[Math.floor(Math.random() * others.length)];
      return { item, isTrue, shownEn: shown.en };
    });
    state = { kind: "ox", pool, roundItems: round, i: 0, score: 0, streak: 0, bestStreak: 0, answered: false, review: [] };
    questionOx();
  }

  function questionOx() {
    const { pool, i, score, streak } = state;
    const q = pool[i];
    state.answered = false;
    const body = `
      <div class="status-row"><span>Question ${i + 1} of ${pool.length}</span><span id="oxScore">${score} correct${streak >= 2 ? ` · 🔥 Combo ×${streak}` : ""}</span></div>
      <div class="track" aria-label="Progress"><div style="width:${(i / pool.length) * 100}%"></div></div>
      <div class="ox-card${streak >= 2 ? " combo" : ""}" id="oxCard">
        <div class="combo-badge${streak >= 2 ? "" : " quiet"}" id="comboBadge">${streak >= 2 ? `🔥 Combo ×${streak}` : "⚡ Speed O/X"}</div>
        <div class="ox-ko" lang="ko">${esc(q.item.ko)}</div>
        <button class="listen secondary ox-listen" id="playWord">▶ Hear it</button>
        <div class="ox-means">means</div>
        <div class="ox-en">${esc(q.shownEn)}</div>
      </div>
      <div class="ox-buttons" role="group" aria-label="True or false">
        <button class="ox-btn ox-true" data-answer="true"><span class="ox-mark" aria-hidden="true">⭕</span><span class="ox-ko-label">맞다</span><small>True</small></button>
        <button class="ox-btn ox-false" data-answer="false"><span class="ox-mark" aria-hidden="true">❌</span><span class="ox-ko-label">틀리다</span><small>False</small></button>
      </div>
      <div class="feedback" id="feedback" aria-live="polite"></div>
      <div class="action-row"><button class="outline" id="restart">Restart</button><button class="primary" id="next" disabled>${i === pool.length - 1 ? "See results" : "Next"} →</button></div>`;

    screen(frame("Speed O/X", kickerFor("ox"), body, "ox"));
    bindCommon("ox");
    $("#playWord").onclick = () => play(q.item);
    app.querySelectorAll(".ox-btn").forEach(b => { b.onclick = () => answerOx(b.dataset.answer === "true", b); });
    $("#next").onclick = () => { if (state.i + 1 === state.pool.length) finishGame("ox"); else { state.i++; questionOx(); } };
  }

  function answerOx(saysTrue, btn) {
    if (!state || state.kind !== "ox" || state.answered) return;
    state.answered = true;
    const q = state.pool[state.i];
    const correct = saysTrue === q.isTrue;
    const f = $("#feedback");
    app.querySelectorAll(".ox-btn").forEach(b => { b.disabled = true; });
    const rightBtn = app.querySelector(q.isTrue ? ".ox-true" : ".ox-false");
    if (rightBtn) rightBtn.classList.add("correct");
    if (correct) {
      state.score++;
      state.streak++;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      btn.classList.add("correct");
      sfx(true);
      f.className = "feedback";
      f.innerHTML = `<strong>${state.streak >= 2 ? `🔥 Combo ×${state.streak} — ` : ""}Correct! ✓</strong>
        <p><b lang="ko">${esc(q.item.ko)}</b> · <span class="rom">${esc(romH(q.item.rom))}</span> — ${esc(q.item.en)}</p>`;
    } else {
      state.streak = 0;
      btn.classList.add("wrong");
      state.review.push({ item: q.item });
      sfx(false);
      f.className = "feedback wrong";
      f.innerHTML = `<strong>Not quite — the answer is ${q.isTrue ? "⭕ 맞다 (true)" : "❌ 틀리다 (false)"}.</strong>
        <p><b lang="ko">${esc(q.item.ko)}</b> · <span class="rom">${esc(romH(q.item.rom))}</span> — ${esc(q.item.en)}</p>`;
    }
    const badge = $("#comboBadge");
    if (badge) {
      if (state.streak >= 2) { badge.classList.remove("quiet"); badge.textContent = `🔥 Combo ×${state.streak}`; }
      else { badge.classList.add("quiet"); badge.textContent = "⚡ Speed O/X"; }
    }
    const card = $("#oxCard"); if (card) card.classList.toggle("combo", state.streak >= 2);
    const s = $("#oxScore"); if (s) s.textContent = state.score + " correct" + (state.streak >= 2 ? ` · 🔥 Combo ×${state.streak}` : "");
    const t = app.querySelector(".track div"); if (t) t.style.width = ((state.i + 1) / state.pool.length) * 100 + "%";
    $("#next").disabled = false;
  }

  /* ================= 🔤 Word Path ================= */
  const WP_SIZE = 4;
  const wpAdjacent = (a, b) => Math.abs(Math.floor(a / WP_SIZE) - Math.floor(b / WP_SIZE)) + Math.abs((a % WP_SIZE) - (b % WP_SIZE)) === 1;
  const wpTargetOf = item => String(item.ko).replace(/\s+/g, "");

  function startWordpath(items) {
    const round = items && items.length ? items : drawRound("wordpath", WORDPATH);
    state = { kind: "wordpath", pool: round, roundItems: round, i: 0, score: 0, attempts: 0, solved: false, review: [], path: [], dragging: false, lastIdx: -1, locked: false };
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
  window.addEventListener("resize", () => { if (state && state.kind === "wordpath") wpDraw(); if (state && state.kind === "connect") drawConnectLines(); });

  /* ================= 🔗 Picture Connect (5 pairs) ================= */
  const PC_FALLBACK_PIC = "🖼️";
  function startConnect(items) {
    const round = items && items.length ? items : drawRound("connect", CONNECT_WORDS);
    state = {
      kind: "connect", pool: round, roundItems: round,
      left: shuffle(round), right: shuffle(round),
      picId: null, wordId: null, links: [], matched: new Set(), mistakes: new Set(),
      score: 0, review: [], lock: false
    };
    questionConnect();
  }

  function questionConnect() {
    const { left, right, pool } = state;
    const body = `
      <div class="status-row"><span>Connected <b id="pcCount">0</b> of ${pool.length} pairs</span><span id="pcScore">0 correct</span></div>
      <div class="track" aria-label="Progress"><div id="pcTrack" style="width:0%"></div></div>
      <div class="prompt connect-prompt">
        <div class="prompt-title">🔗 Connect each picture to the Korean word</div>
        <p class="context">Tap a picture on the left, then tap its Korean word on the right. Tap a word to hear it.</p>
        <button class="hint-toggle" id="hintToggle" aria-expanded="false">Show hint (English meaning)</button>
      </div>
      <div class="pc-board" id="pcBoard">
        <svg class="pc-lines" id="pcLines" aria-hidden="true"></svg>
        <div class="pc-col pc-left" role="group" aria-label="Pictures">
          ${left.map(it => `<button type="button" class="pc-card pc-pic${it.img ? " has-img" : ""}" data-side="pic" data-id="${it.id}" aria-label="Picture card" aria-pressed="false">${it.img ? `<img class="pc-img" src="${esc(it.img)}" alt="" draggable="false" decoding="async">` : `<span class="pc-emoji" aria-hidden="true">${esc(it.pic || PC_FALLBACK_PIC)}</span>`}<span class="pc-en-hint" hidden>${esc(it.en)}</span></button>`).join("")}
        </div>
        <div class="pc-col pc-right" role="group" aria-label="Korean words">
          ${right.map(it => `<button type="button" class="pc-card pc-word" data-side="word" data-id="${it.id}" lang="ko" aria-pressed="false">${esc(it.ko)}</button>`).join("")}
        </div>
      </div>
      <div class="feedback" id="feedback" aria-live="polite"></div>
      <div class="audio-status" role="status" data-audio-status></div>
      <div class="action-row"><button class="outline" id="restart">Restart</button><button class="primary" id="next" disabled>See results →</button></div>`;

    screen(frame("Picture Connect", kickerFor("connect"), body, "connect"));
    bindCommon("connect");
    $("#hintToggle").onclick = () => toggleConnectHint();
    app.querySelectorAll(".pc-card").forEach(b => { b.onclick = () => tapConnect(b.dataset.side, Number(b.dataset.id), b); });
    $("#next").onclick = () => finishGame("connect");
    requestAnimationFrame(drawConnectLines);
  }

  function toggleConnectHint() {
    const btn = $("#hintToggle");
    const spans = app.querySelectorAll(".pc-en-hint");
    if (!btn || !spans.length) return;
    const open = spans[0].hidden;
    spans.forEach(s => { s.hidden = !open; });
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Hide hint (English meaning)" : "Show hint (English meaning)";
    requestAnimationFrame(drawConnectLines);
  }

  function tapConnect(side, id, btn) {
    if (!state || state.kind !== "connect" || state.lock) return;
    const item = state.pool.find(x => x.id === id);
    if (!item) return;
    if (side === "word") play(item);
    if (state.matched.has(id)) return;
    if (side === "pic") state.picId = state.picId === id ? null : id;
    else state.wordId = state.wordId === id ? null : id;
    syncConnectSelection();
    if (state.picId == null || state.wordId == null) return;

    const pid = state.picId, wid = state.wordId;
    const f = $("#feedback");
    if (pid === wid) {
      state.matched.add(pid);
      state.links.push({ pic: pid, word: wid, color: "ok" });
      state.picId = null; state.wordId = null;
      if (!state.mistakes.has(pid)) state.score++;
      else state.review.push({ item });
      sfx(true);
      syncConnectSelection();
      updateConnectStatus();
      play(item);
      if (f) { f.className = "feedback"; f.innerHTML = `<strong>✓ Connected!</strong><p><b lang="ko">${esc(item.ko)}</b> · <span class="rom">${esc(romH(item.rom))}</span> — ${esc(item.en)}</p>`; }
      requestAnimationFrame(drawConnectLines);
      if (state.matched.size === state.pool.length) connectComplete();
    } else {
      state.lock = true;
      state.mistakes.add(pid); state.mistakes.add(wid);
      state.links.push({ pic: pid, word: wid, color: "bad" });
      syncConnectSelection();
      requestAnimationFrame(drawConnectLines);
      const picBtn = app.querySelector(`.pc-pic[data-id="${pid}"]`);
      const wordBtn = app.querySelector(`.pc-word[data-id="${wid}"]`);
      [picBtn, wordBtn].forEach(el => { if (el) el.classList.add("wrong"); });
      if (f) { f.className = "feedback wrong"; f.innerHTML = `<strong>Not quite — try another pair.</strong>`; }
      sfx(false);
      setTimeout(() => {
        if (!state || state.kind !== "connect") return;
        state.links = state.links.filter(l => l.color !== "bad");
        [picBtn, wordBtn].forEach(el => { if (el) el.classList.remove("wrong"); });
        state.picId = null; state.wordId = null;
        state.lock = false;
        syncConnectSelection();
        drawConnectLines();
        const fb = $("#feedback");
        if (fb && fb.classList.contains("wrong")) { fb.className = "feedback"; fb.innerHTML = ""; }
      }, 650);
    }
  }

  function syncConnectSelection() {
    app.querySelectorAll(".pc-card").forEach(b => {
      const id = Number(b.dataset.id), side = b.dataset.side;
      const matched = state.matched.has(id);
      const sel = (side === "pic" && state.picId === id) || (side === "word" && state.wordId === id);
      b.classList.toggle("matched", matched);
      b.classList.toggle("selected", sel && !matched);
      b.disabled = matched;
      b.setAttribute("aria-pressed", String(sel));
    });
  }

  function updateConnectStatus() {
    const c = $("#pcCount"); if (c) c.textContent = state.matched.size;
    const sc = $("#pcScore"); if (sc) sc.textContent = state.score + " correct";
    const tr = $("#pcTrack"); if (tr) tr.style.width = (state.matched.size / state.pool.length) * 100 + "%";
  }

  function connectComplete() {
    const f = $("#feedback");
    if (f) { f.className = "feedback"; f.innerHTML = `<strong>All ${state.pool.length} pairs connected ✓</strong><p>Tap “See results” to finish.</p>`; }
    const ht = $("#hintToggle"); if (ht) ht.hidden = true;
    const next = $("#next"); if (next) next.disabled = false;
  }

  function drawConnectLines() {
    if (!state || state.kind !== "connect") return;
    const board = $("#pcBoard"), svg = $("#pcLines");
    if (!board || !svg) return;
    const box = board.getBoundingClientRect();
    if (!box.width || !box.height) return;
    svg.setAttribute("viewBox", `0 0 ${box.width.toFixed(1)} ${box.height.toFixed(1)}`);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    const NS = "http://www.w3.org/2000/svg";
    const centre = el => {
      const r = el.getBoundingClientRect();
      return [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2];
    };
    state.links.forEach(l => {
      const p = board.querySelector(`.pc-pic[data-id="${l.pic}"]`);
      const w = board.querySelector(`.pc-word[data-id="${l.word}"]`);
      if (!p || !w) return;
      const [x1, y1] = centre(p), [x2, y2] = centre(w);
      const ln = document.createElementNS(NS, "line");
      ln.setAttribute("x1", x1.toFixed(1)); ln.setAttribute("y1", y1.toFixed(1));
      ln.setAttribute("x2", x2.toFixed(1)); ln.setAttribute("y2", y2.toFixed(1));
      ln.setAttribute("class", l.color === "bad" ? "pc-line bad" : "pc-line ok");
      svg.appendChild(ln);
    });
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
    state = { kind: "wheel", items: WHEEL, roundItems: WHEEL, rotation: 0, spins: 0, used: new Set(), spinning: false, current: null, score: 0, review: [], token: 0 };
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
    const canNext = HAS_NEXT_ROUND.has(kind);
    const actions = canNext
      ? `<div class="action-row result-actions"><div class="action-secondary"><button class="outline" id="again">Play Again</button><button class="outline" id="other">${other} →</button></div><button class="primary" id="nextRound">Next ${total} →</button></div>`
      : `<div class="action-row"><button class="outline" id="again">Play Again</button><button class="primary" id="other">${other} →</button></div>`;
    const body = `<div class="result"><div><div class="hand">Round complete!</div><h2>${score === total ? "Excellent!" : "Nice work!"}</h2><div class="result-score">${score} / ${total}</div><p>Best: ${progress[kind + "Best"]}/${total} ✓ · saved on this device.</p></div><div class="big-check" aria-hidden="true">✓</div></div>
      ${review.length
        ? `<div class="review-list"><h3>${m.review}</h3>${review.map(r => `<div class="review-item"><strong lang="ko">${esc(r.item.ko)}</strong><p>${esc(romH(r.item.rom))} · ${esc(r.item.en)}</p></div>`).join("")}</div>`
        : `<p class="all-perfect">${m.perfect}</p>`}
      ${actions}`;
    screen(frame(m.name, "Results", body, kind));
    $("#back").onclick = home;
    if ($("#nextRound")) $("#nextRound").onclick = () => start(kind);
    $("#again").onclick = () => { resetDeck(kind); start(kind); };
    $("#other").onclick = () => { if (nextKind) setup(nextKind); else home(); };
  }

  function bindCommon(kind) {
    $("#back").onclick = home;
    $("#restart").onclick = () => {
      const items = state && state.roundItems;
      if (items && items.length) start(kind, items);
      else setup(kind);
    };
  }

  $("#home").onclick = home;
  home();
})();
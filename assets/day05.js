/* SEOUL QUEST · Day 05 data (source: SEOUL_QUEST Day 05 v3 PDF, NBSP normalised to plain spaces) */
window.SEOUL_QUEST = {
  day: "05",
  storageKey: "sq-d05-v2",
  audioPrefix: "audio/day05_",
  audioVersion: 6,
  hero: {
    eyebrow: "Day 05 / Market & City Culture",
    heading: "MARKET TO<br>MODERN SEOUL",
    hand: "Gwangjang stalls, pop-ups & DDP",
    blurb: "Practice food words, bargaining and permission questions from Gwangjang Market to Cheonggyecheon and DDP.",
    route: "Gwangjang Market → Pop-up store → Cheonggyecheon → DDP"
  },
  games: ["build", "balloon", "connect"],
  copy: {
    build: {
      sideText: "Read the situation and build what you would really say.",
      noteTitle: "5 sentences per round from your Day 05 book",
      noteText: "Bargaining, asking permission and pop-up entry questions."
    },
    balloon: {
      sideText: "Look for these words on market signs, menus and queue boards.",
      noteTitle: "6 words per round from your Day 05 book",
      noteText: "Market dishes, flavours and queue and event words from Gwangjang Market to DDP."
    },
    connect: {
      sideText: "Match each picture to the Korean word — meat, ramen, triangle gimbap, chili pepper, dumplings, discount, plastic bag and free.",
      noteTitle: "5 pictures per round · 8 in all from your Day 05 book",
      noteText: "고기 · 라면 · 삼각김밥 · 고추 · 만두 · 할인 · 봉지 · 무료 — connect each picture to its word."
    }
  },
  /* 🧩 Sentence Builder sentences (8) — Day 05 v3 (includes 두 개 사면 좀 깎아 주세요.) */
  sentences: [
    {
      id: 101, who: "you",
      ko: "두 개 사면 좀 깎아 주세요.",
      rom: "du gae samyeon jom kkakka juseyo.",
      en: "Please give me a discount if I buy two.",
      situation: "At a Gwangjang Market goods stall. Buy two and ask for a small discount.",
      blocks: ["두 개", "사면", "좀", "깎아 주세요."]
    },
    {
      id: 102, who: "you",
      ko: "좀 깎아 주실 수 있어요?",
      rom: "jom kkakka jusil su isseoyo?",
      en: "Could you lower the price a little?",
      situation: "You like an item at a market stall. Ask politely whether the seller can lower the price.",
      blocks: ["좀 깎아", "주실 수", "있어요?"]
    },
    {
      id: 103, who: "you",
      ko: "호텔로 보낼 수 있어요?",
      rom: "hotello bonael su isseoyo?",
      en: "Can you send it to my hotel?",
      situation: "You bought a heavy box of dried seafood. Ask if the stall can send it to your hotel.",
      blocks: ["호텔로", "보낼 수", "있어요?"]
    },
    {
      id: 104, who: "you",
      ko: "여기 앉아도 돼요?",
      rom: "yeogi anjado dwaeyo?",
      en: "May I sit here?",
      situation: "At the market food stall. Ask whether you may sit at this seat.",
      blocks: ["여기", "앉아도", "돼요?"]
    },
    {
      id: 105, who: "you",
      ko: "이거 가져가도 돼요?",
      rom: "igeo gajyeogado dwaeyo?",
      en: "May I take this with me?",
      situation: "You see a snack you want to take away. Ask whether you may take it with you.",
      blocks: ["이거", "가져가도", "돼요?"]
    },
    {
      id: 106, who: "you",
      ko: "예약 없이 들어갈 수 있어요?",
      rom: "yeyak eopsi deureogal su isseoyo?",
      en: "Can I enter without a reservation?",
      situation: "You pass a pop-up store with no booking. Ask whether you can go in without a reservation.",
      blocks: ["예약 없이", "들어갈 수", "있어요?"]
    },
    {
      id: 107, who: "staff",
      ko: "현장 접수는 마감됐어요.",
      rom: "hyeonjang jeopsuneun magamdwaesseoyo.",
      en: "Walk-in registration has closed.",
      situation: "At a pop-up store. You ask to register on site, and the staff member answers.",
      blocks: ["현장", "접수는", "마감됐어요."]
    },
    {
      id: 108, who: "you",
      ko: "여기서 먹을 수 있어요?",
      rom: "yeogiseo meogeul su isseoyo?",
      en: "Can I eat here?",
      situation: "You bought food at the market. Ask whether you can eat it here.",
      blocks: ["여기서", "먹을 수", "있어요?"]
    }
  ],
  /* 🎈 Balloon Pop · 🔗 Picture Connect words (12) — Day 05 v4 (picture-first nouns) */
  words: [
    { id: 1,  ko: "빵",         rom: "ppang",             en: "Bread", pic: "🍞" },
    { id: 2,  ko: "고기",       rom: "gogi",              en: "Meat", pic: "🥩" },
    { id: 3,  ko: "삼각김밥",   rom: "samgakgimbap",      en: "Triangle gimbap", pic: "🍙" },
    { id: 4,  ko: "핫도그",     rom: "hatdogeu",          en: "Hot dog", pic: "🌭" },
    { id: 5,  ko: "라면",       rom: "ramyeon",           en: "Ramen", pic: "🍜" },
    { id: 6,  ko: "햄버거",     rom: "haembeogeo",        en: "Burger", pic: "🍔" },
    { id: 7,  ko: "바나나",     rom: "banana",            en: "Banana", pic: "🍌" },
    { id: 8,  ko: "쿠키",       rom: "kuki",              en: "Cookie", pic: "🍪" },
    { id: 9,  ko: "만두",       rom: "mandu",             en: "Dumplings", pic: "🥟" },
    { id: 10, ko: "고추",       rom: "gochu",             en: "Chili pepper", pic: "🌶️" },
    { id: 11, ko: "표",         rom: "pyo",               en: "Ticket", pic: "🎫" },
    { id: 12, ko: "선물",       rom: "seonmul",           en: "Gift", pic: "🎁" }
  ],
  /* 🔗 Picture Connect — 8 pairs, each with its own custom illustration (Day 05 v6).
     Rounds deal 5 pairs at a time and Next continues through the 8-pair deck. Audio by id:
     day05_002 고기 · 005 라면 · 003 삼각김밥 · 010 고추 · 009 만두 · 021 할인 · 022 봉지 · 023 무료. */
  connectWords: [
    { id: 2,  ko: "고기",       rom: "gogi",         en: "Meat",             pic: "🥩", img: "assets/img/pc_d05_gogi.jpg?v=5" },
    { id: 5,  ko: "라면",       rom: "ramyeon",      en: "Ramen",            pic: "🍜", img: "assets/img/pc_d05_ramyeon.jpg?v=5" },
    { id: 3,  ko: "삼각김밥",   rom: "samgakgimbap", en: "Triangle gimbap",  pic: "🍙", img: "assets/img/pc_d05_samgak.jpg?v=5" },
    { id: 10, ko: "고추",       rom: "gochu",        en: "Chili pepper",     pic: "🌶️", img: "assets/img/pc_d05_gochu.jpg?v=5" },
    { id: 9,  ko: "만두",       rom: "mandu",        en: "Dumplings",        pic: "🥟", img: "assets/img/pc_d05_mandu.jpg?v=5" },
    { id: 21, ko: "할인",       rom: "halin",        en: "Discount",         pic: "🏷️", img: "assets/img/pc_d05_halin.jpg?v=6" },
    { id: 22, ko: "봉지",       rom: "bongji",       en: "Plastic bag",      pic: "🛍️", img: "assets/img/pc_d05_bongji.jpg?v=6" },
    { id: 23, ko: "무료",       rom: "muryo",        en: "Free",             pic: "🎁", img: "assets/img/pc_d05_muryo.jpg?v=6" }
  ],
  /* 🎯 Real Seoul Mission — checked on the spot; saved on this device as sq-d05-mission-v1 */
  missions: [
    { text: "Try saying “두 개 사면 좀 깎아 주세요.” politely at a stall", audioId: 101 },
    { text: "Pick 3 cute socks or keyrings" }
  ]
};

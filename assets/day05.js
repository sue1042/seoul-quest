/* SEOUL QUEST · Day 05 data (source: SEOUL_QUEST Day 05 v3 PDF, NBSP normalised to plain spaces) */
window.SEOUL_QUEST = {
  day: "05",
  storageKey: "sq-d05-v2",
  audioPrefix: "audio/day05_",
  audioVersion: 3,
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
      sideText: "Match each picture to the Korean word — market dishes, flavours and queue words.",
      noteTitle: "5 pictures per round from your Day 05 book",
      noteText: "Market dishes, flavours and queue and event words — connect each picture to its word."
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
  /* 🎈 Balloon Pop · 🔗 Picture Connect words (12) — Day 05 v3 */
  words: [
    { id: 1,  ko: "빈대떡",     rom: "bindaetteok",       en: "Mung bean pancake", pic: "🥞" },
    { id: 2,  ko: "고기",       rom: "gogi",              en: "Meat", pic: "🥩" },
    { id: 3,  ko: "삼각김밥",   rom: "samgakgimbap",      en: "Triangle gimbap", pic: "🍙" },
    { id: 4,  ko: "순대",       rom: "sundae",            en: "Blood sausage", pic: "🌭" },
    { id: 5,  ko: "모둠전",     rom: "modumjeon",         en: "Assorted jeon", pic: "🥘" },
    { id: 6,  ko: "동그랑땡",   rom: "donggeurangttaeng", en: "Meat patties", pic: "🧆" },
    { id: 7,  ko: "고소해요",   rom: "gosohaeyo",         en: "Nutty / savoury", pic: "🥜" },
    { id: 8,  ko: "바삭해요",   rom: "basakhaeyo",        en: "Crispy", pic: "🍪" },
    { id: 9,  ko: "만두",       rom: "mandu",             en: "Dumplings", pic: "🥟" },
    { id: 10, ko: "매워요",     rom: "maewoyo",           en: "Spicy", pic: "🌶️" },
    { id: 11, ko: "대기 번호",  rom: "daegi beonho",      en: "Queue number", pic: "🎫" },
    { id: 12, ko: "사은품",     rom: "saeunpum",          en: "Free gift", pic: "🎁" }
  ],
  /* 🎯 Real Seoul Mission — checked on the spot; saved on this device as sq-d05-mission-v1 */
  missions: [
    { text: "Try saying “두 개 사면 좀 깎아 주세요.” politely at a stall", audioId: 101 },
    { text: "Pick 3 cute socks or keyrings" }
  ]
};

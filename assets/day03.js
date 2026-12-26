/* SEOUL QUEST · Day 03 data (source: SEOUL_QUEST Day 03 v3 PDF, NBSP normalised to plain spaces) */
window.SEOUL_QUEST = {
  day: "03",
  storageKey: "sq-d03-v2",
  audioPrefix: "audio/day03_",
  hero: {
    eyebrow: "Day 03 / Markets & Skyline",
    heading: "MARKETS &<br>SKYLINE",
    hand: "Rice cakes, cable cars & night views",
    blurb: "Practice prices, street snacks and signs from Namdaemun Market to Namsan and N Seoul Tower.",
    route: "Namdaemun Market → Myeongdong → Namsan → N Seoul Tower"
  },
  games: ["balloon", "build", "wordpath"],
  copy: {
    balloon: {
      sideText: "Look for these words on market signs, menus and at the cable car.",
      noteTitle: "12 words from your Day 03 book",
      noteText: "Prices, market goods, street snacks, cable cars and night views from Namdaemun to Namsan."
    },
    build: {
      sideText: "Read the situation and build what you would really say.",
      noteTitle: "8 sentences from your Day 03 book",
      noteText: "Street food, tickets, tax-free shopping and dinner at a Myeongdong table."
    }
  },
  /* 🎈 Balloon Pop words (12) — Day 03 v3 */
  words: [
    { id: 1,  ko: "양말",     rom: "yangmal",     en: "Socks" },
    { id: 2,  ko: "가격",     rom: "gagyeok",     en: "Price" },
    { id: 3,  ko: "떡볶이",   rom: "tteokbokki",  en: "Spicy rice cakes" },
    { id: 4,  ko: "어묵",     rom: "eomuk",       en: "Fish cake" },
    { id: 5,  ko: "계란빵",   rom: "gyeranppang", en: "Egg bread" },
    { id: 6,  ko: "케이블카", rom: "keibeulka",   en: "Cable car" },
    { id: 7,  ko: "왕복",     rom: "wangbok",     en: "Round trip" },
    { id: 8,  ko: "편도",     rom: "pyeondo",     en: "One way" },
    { id: 9,  ko: "전망대",   rom: "jeonmangdae", en: "Observatory" },
    { id: 10, ko: "야경",     rom: "yagyeong",    en: "Night view" },
    { id: 11, ko: "칼국수",   rom: "kalguksu",    en: "Noodle soup" },
    { id: 12, ko: "만두",     rom: "mandu",       en: "Dumplings" }
  ],
  /* 🔤 Word Path words (8) — 4×4 syllable grid, path = adjacent cell indexes (row-major 0–15); audio reuses the same id */
  wordpath: [
    { id: 3, ko: "떡볶이", rom: "tteokbokki", en: "Spicy rice cakes", path: [6, 5, 9], grid: ["가", "복", "두", "칼", "만", "볶", "떡", "란", "대", "이", "어", "왕", "국", "수", "카", "망"] },
    { id: 5, ko: "계란빵", rom: "gyeranppang", en: "Egg bread", path: [4, 5, 9], grid: ["국", "칼", "격", "블", "계", "란", "전", "왕", "대", "빵", "두", "케", "도", "만", "볶", "떡"] },
    { id: 6, ko: "케이블카", rom: "keibeulka", en: "Cable car", path: [8, 9, 10, 6], grid: ["두", "왕", "야", "편", "볶", "칼", "카", "떡", "케", "이", "블", "어", "묵", "빵", "경", "계"] },
    { id: 9, ko: "전망대", rom: "jeonmangdae", en: "Observatory", path: [7, 3, 2], grid: ["격", "이", "대", "망", "떡", "두", "카", "전", "말", "어", "만", "가", "왕", "계", "수", "블"] },
    { id: 11, ko: "칼국수", rom: "kalguksu", en: "Noodle soup", path: [10, 11, 7], grid: ["대", "어", "복", "가", "떡", "이", "란", "수", "전", "격", "칼", "국", "도", "두", "왕", "케"] },
    { id: 10, ko: "야경", rom: "yagyeong", en: "Night view", path: [7, 11], grid: ["떡", "두", "복", "블", "말", "왕", "수", "야", "이", "가", "묵", "경", "카", "격", "망", "도"] },
    { id: 1, ko: "양말", rom: "yangmal", en: "Socks", path: [15, 11], grid: ["격", "편", "만", "망", "야", "란", "케", "두", "묵", "대", "전", "말", "볶", "카", "떡", "양"] },
    { id: 4, ko: "어묵", rom: "eomuk", en: "Fish cake", path: [9, 8], grid: ["격", "카", "가", "만", "란", "복", "계", "도", "묵", "어", "대", "양", "케", "수", "칼", "야"] }
  ],
  /* 🧩 Sentence Builder sentences (8) — Day 03 v3 (includes 다 해서 얼마예요? / 물은 셀프예요.) */
  sentences: [
    {
      id: 101, who: "you",
      ko: "떡볶이 1인분 주세요.",
      rom: "tteokbokki irinbun juseyo.",
      en: "One serving of tteokbokki, please.",
      situation: "At a Myeongdong street-food stall. Order one serving of spicy rice cakes.",
      blocks: ["떡볶이", "1인분", "주세요."]
    },
    {
      id: 102, who: "you",
      ko: "표는 어디서 사요?",
      rom: "pyoneun eodiseo sayo?",
      en: "Where do I buy tickets?",
      situation: "At the foot of Namsan. Ask where to buy cable-car tickets.",
      blocks: ["표는", "어디서", "사요?"]
    },
    {
      id: 103, who: "you",
      ko: "다 해서 얼마예요?",
      rom: "da haeseo eolmayeyo?",
      en: "How much is the total?",
      situation: "At the N Seoul Tower ticket counter. Ask for the total price.",
      blocks: ["다 해서", "얼마예요?"]
    },
    {
      id: 104, who: "staff",
      ko: "물은 셀프예요.",
      rom: "mureun selpeuyeyo.",
      en: "Water is self-service.",
      situation: "At a Myeongdong restaurant. You ask for water, and the staff member replies.",
      blocks: ["물은", "셀프예요."]
    },
    {
      id: 105, who: "you",
      ko: "칼국수랑 만두 주세요.",
      rom: "kalguksurang mandu juseyo.",
      en: "Noodle soup and dumplings, please.",
      situation: "For dinner in Myeongdong. Order noodle soup and dumplings.",
      blocks: ["칼국수랑", "만두", "주세요."]
    },
    {
      id: 106, who: "you",
      ko: "매장에서 택스 리펀 돼요?",
      rom: "maejangeseo taekseu ripeon dwaeyo?",
      en: "Can I get a tax refund in this store?",
      situation: "At Olive Young in Myeongdong. Ask whether the store offers a tax refund.",
      blocks: ["매장에서", "택스 리펀", "돼요?"]
    },
    {
      id: 107, who: "you",
      ko: "선크림 추천해 주세요.",
      rom: "seonkeurim chucheonhae juseyo.",
      en: "Please recommend a sunscreen.",
      situation: "At a skincare shop. Ask the staff to recommend a sunscreen.",
      blocks: ["선크림", "추천해", "주세요."]
    },
    {
      id: 108, who: "you",
      ko: "이거 써 봐도 돼요?",
      rom: "igeo sseo bwado dwaeyo?",
      en: "Can I try this?",
      situation: "You see a tester bottle. Ask whether you may try this product.",
      blocks: ["이거", "써 봐도", "돼요?"]
    }
  ],
  /* 🎯 Real Seoul Mission — checked on the spot; saved on this device as sq-d03-mission-v1 */
  missions: [
    { text: "Order coffee & spot “물은 셀프예요.”", audioId: 104 },
    { text: "At the market, ask “다 해서 얼마예요?”", audioId: 103 }
  ]
};

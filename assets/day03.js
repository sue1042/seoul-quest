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
  games: ["balloon", "build"],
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
  ]
};

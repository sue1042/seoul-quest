/* SEOUL QUEST · Day 01 data (source: SEOUL_QUEST Day 01 v3 PDF, NBSP normalised to plain spaces) */
window.SEOUL_QUEST = {
  day: "01",
  storageKey: "sq-d01-v2",
  audioPrefix: "audio/day01_",
  games: ["balloon", "build"],
  hero: {
    eyebrow: "Day 01 / Arrival",
    heading: "WELCOME<br>TO KOREA!",
    hand: "Your first Korean adventure",
    blurb: "Practice the signs you see and the conversations you hear on your first day in Seoul.",
    route: "Incheon Airport → Seoul Station → Hotel"
  },
  /* 🎈 Balloon Pop words (12) — ko / romaja / English from Day 01 v3 */
  words: [
    { id: 1,  ko: "입국",     rom: "ipguk",           en: "Entry" },
    { id: 2,  ko: "수하물",   rom: "suhamul",         en: "Baggage" },
    { id: 3,  ko: "출구",     rom: "chulgu",          en: "Exit" },
    { id: 4,  ko: "화장실",   rom: "hwajangsil",      en: "Restroom" },
    { id: 5,  ko: "환전",     rom: "hwanjeon",        en: "Currency exchange" },
    { id: 6,  ko: "세관",     rom: "segwan",          en: "Customs" },
    { id: 7,  ko: "공항철도", rom: "gonghangcheoldo", en: "Airport Railroad" },
    { id: 8,  ko: "편의점",   rom: "pyeonuijeom",     en: "Convenience store" },
    { id: 9,  ko: "교통카드", rom: "gyotongkadeu",    en: "Transport card" },
    { id: 10, ko: "충전",     rom: "chungjeon",       en: "Top-up" },
    { id: 11, ko: "일반열차", rom: "ilban yeolcha",   en: "All-stop train" },
    { id: 12, ko: "직통열차", rom: "jiktong yeolcha", en: "Express train" }
  ],
  /* 🧩 Sentence Builder sentences (8) — real orders, questions and replies from Day 01 v3 */
  sentences: [
    {
      id: 101, who: "you",
      ko: "티머니 카드 하나 주세요.",
      rom: "timeoni kadeu hana juseyo.",
      en: "One T-money card, please.",
      situation: "At the convenience store in the arrivals hall. Ask for one T-money card.",
      blocks: ["티머니", "카드", "하나", "주세요."]
    },
    {
      id: 102, who: "you",
      ko: "만 원 충전해 주세요.",
      rom: "man won chungjeonhae juseyo.",
      en: "Please top up 10,000 won.",
      situation: "Your T-money card is empty. Ask the clerk to top it up with 10,000 won.",
      blocks: ["만 원", "충전해", "주세요."]
    },
    {
      id: 103, who: "you",
      ko: "이 열차 서울역 가요?",
      rom: "i yeolcha seoullyeok gayo?",
      en: "Does this train go to Seoul Station?",
      situation: "At the airport railway platform. Ask if this train goes to Seoul Station.",
      blocks: ["이 열차", "서울역", "가요?"]
    },
    {
      id: 104, who: "staff", role: "Hotel staff",
      ko: "여권 좀 보여 주세요.",
      rom: "yeogwon jom boyeo juseyo.",
      en: "May I see your passport?",
      situation: "At the hotel reception. The staff member asks to see your passport.",
      blocks: ["여권", "좀", "보여 주세요."]
    },
    {
      id: 105, who: "you",
      ko: "배달 음식 어디서 받아요?",
      rom: "baedal eumsik eodiseo badayo?",
      en: "Where do I collect food delivery?",
      situation: "You ordered food to your hotel. Ask the receptionist where to collect it.",
      blocks: ["배달 음식", "어디서", "받아요?"]
    },
    {
      id: 106, who: "you",
      ko: "다른 맛으로 해도 돼요?",
      rom: "dareun maseuro haedo dwaeyo?",
      en: "Can I choose a different flavour?",
      situation: "At the convenience store. Ask if you can choose a different flavour.",
      blocks: ["다른 맛으로", "해도", "돼요?"]
    },
    {
      id: 107, who: "you",
      ko: "이거 원 플러스 원이에요?",
      rom: "igeo won peulleoseu wonieyo?",
      en: "Is this a 1+1 deal?",
      situation: "You see a 1+1 sign at the convenience store. Ask if this item is part of the deal.",
      blocks: ["이거", "원 플러스", "원이에요?"]
    },
    {
      id: 108, who: "you",
      ko: "여기서 먹을 거예요.",
      rom: "yeogiseo meogeul geoyeyo.",
      en: "I’m going to eat here.",
      situation: "You bought snacks at the convenience store and want to eat them there.",
      blocks: ["여기서", "먹을", "거예요."]
    }
  ],
  /* 🎯 Real Seoul Mission — checked on the spot; saved on this device as sq-d01-mission-v1 */
  missions: [
    { text: "Buy a 1+1 new snack or banana milk — ask “다른 맛으로 해도 돼요?”", audioId: 106 },
    { text: "Charge your T-money card — “만 원 충전해 주세요.”", audioId: 102 }
  ]
};

/* SEOUL QUEST · Day 09 data (source: SEOUL_QUEST Day 09 v3 PDF, NBSP normalised to plain spaces) */
window.SEOUL_QUEST = {
  day: "09",
  storageKey: "sq-d09-v2",
  audioPrefix: "audio/day09_",
  hero: {
    eyebrow: "Day 09 / Explore Beyond Seoul",
    heading: "EXPLORE<br>BEYOND SEOUL",
    hand: "Day trips, sights & local food",
    blurb: "Practice asking for recommendations, checking entry rules and describing what you see on a day trip.",
    route: "Tourist info → Attraction → Walking trail → Local food → Viewpoint"
  },
  games: ["balloon", "build"],
  copy: {
    balloon: {
      sideText: "Look for these words on attraction signs and walking trails.",
      noteTitle: "6 words per round from your Day 09 book",
      noteText: "Tourist information, attraction signs, trails and viewpoints from your day trip."
    },
    build: {
      sideText: "Read the situation and build what you would really say on a day trip.",
      noteTitle: "5 sentences per round from your Day 09 book",
      noteText: "Asking for a recommendation, checking rules, finding a rest and sharing your impressions."
    }
  },
  /* 🎈 Balloon Pop words (12) — Day 09 v3 */
  words: [
    { id: 1,  ko: "관광 안내소", rom: "gwan-gwang annaeso", en: "Tourist information" },
    { id: 2,  ko: "명소",       rom: "myeongso",           en: "Landmark" },
    { id: 3,  ko: "특산물",     rom: "teuksanmul",         en: "Local speciality" },
    { id: 4,  ko: "입장료",     rom: "ipjangnyo",          en: "Admission fee" },
    { id: 5,  ko: "예약 필수",  rom: "yeyak pilsu",        en: "Booking required" },
    { id: 6,  ko: "촬영 금지",  rom: "chwaryeong geumji",  en: "No photography" },
    { id: 7,  ko: "출입 금지",  rom: "churip geumji",      en: "No entry" },
    { id: 8,  ko: "공사 중",    rom: "gongsa jung",        en: "Under construction" },
    { id: 9,  ko: "임시 휴관",  rom: "imsi hyugwan",       en: "Temporarily closed" },
    { id: 10, ko: "갈림길",     rom: "gallimgil",          en: "Fork in the path" },
    { id: 11, ko: "전망대",     rom: "jeonmangdae",        en: "Viewpoint" },
    { id: 12, ko: "등산로",     rom: "deungsanno",         en: "Hiking trail" }
  ],
  /* 🧩 Sentence Builder — 8 real sentences from Day 09 v3 */
  sentences: [
    {
      id: 101, who: "you",
      ko: "맛집 추천해 주세요.",
      rom: "matjip chucheonhae juseyo.",
      en: "Please recommend a restaurant.",
      situation: "At the tourist information centre. Ask the staff for a good local restaurant.",
      blocks: ["맛집", "추천해", "주세요."]
    },
    {
      id: 102, who: "you",
      ko: "여기는 뭐가 유명해요?",
      rom: "yeogineun mwoga yumyeonghaeyo?",
      en: "What is this area famous for?",
      situation: "You have just arrived in a new town. Ask a local what this area is famous for.",
      blocks: ["여기는", "뭐가", "유명해요?"]
    },
    {
      id: 103, who: "you",
      ko: "미리 예약해야 돼요?",
      rom: "miri yeyakaeya dwaeyo?",
      en: "Do I have to book in advance?",
      situation: "At an attraction entrance. Read the notice and ask whether you have to book in advance.",
      blocks: ["미리", "예약해야", "돼요?"]
    },
    {
      id: 104, who: "you",
      ko: "여기서 찍어도 돼요?",
      rom: "yeogiseo jjigeodo dwaeyo?",
      en: "May I take photos here?",
      situation: "At a sightseeing spot. Ask a staff member whether you may take photos here.",
      blocks: ["여기서", "찍어도", "돼요?"]
    },
    {
      id: 105, who: "you",
      ko: "구경하는 데 얼마나 걸려요?",
      rom: "gugyeonghaneun de eolmana geollyeoyo?",
      en: "How long to look around?",
      situation: "At the entrance to a walking route. Ask how long it takes to look around.",
      blocks: ["구경하는 데", "얼마나", "걸려요?"]
    },
    {
      id: 106, who: "you",
      ko: "여기서만 먹을 수 있어요?",
      rom: "yeogiseoman meogeul su isseoyo?",
      en: "Can I only eat it here?",
      situation: "At a local speciality shop. Ask the seller whether you can only eat it here.",
      blocks: ["여기서만", "먹을 수", "있어요?"]
    },
    {
      id: 107, who: "you",
      ko: "짐 맡길 수 있는 곳 있어요?",
      rom: "jim matgil su inneun got isseoyo?",
      en: "Is there a place to leave luggage?",
      situation: "You have a day trip with a bag. Ask at the information centre where you can leave luggage.",
      blocks: ["짐", "맡길 수 있는", "곳 있어요?"]
    },
    {
      id: 108, who: "you",
      ko: "생각보다 좋아요.",
      rom: "saenggakboda joayo.",
      en: "It is better than I expected.",
      situation: "At a viewpoint. Tell your travel companion how much you like it.",
      blocks: ["생각보다", "좋아요."]
    }
  ],
  /* 🎯 Real Seoul Mission — checked on the spot; saved on this device as sq-d09-mission-v1 */
  missions: [
    { text: "Spot & photograph 3 Hangul signs you can read yourself", audioId: 104 },
    { text: "Try a traditional Korean tea or snack", audioId: 106 }
  ]
};

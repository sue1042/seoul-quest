/* SEOUL QUEST · Day 08 data (source: SEOUL_QUEST Day 08 v3 PDF, NBSP normalised to plain spaces) */
window.SEOUL_QUEST = {
  day: "08",
  storageKey: "sq-d08-v2",
  audioPrefix: "audio/day08_",
  hero: {
    eyebrow: "Day 08 / Travel Beyond Seoul",
    heading: "BEYOND<br>SEOUL",
    hand: "Train, express bus & rental car",
    blurb: "Practice train tickets, bus stops, rental cars and parking signs for a trip out of Seoul.",
    route: "Seoul Station → Gangneung (KTX) → Sokcho → Car park"
  },
  games: ["build", "listen"],
  copy: {
    listen: {
      sideText: "Hear each word and pick its meaning — travel signs, tickets and road words.",
      noteTitle: "5 words per round from your Day 08 book",
      noteText: "Train tickets, seats, express buses, tolls and parking words from Day 08."
    },
    build: {
      sideText: "Read the situation and build what you would really say on the road.",
      noteTitle: "5 sentences per round from your Day 08 book",
      noteText: "Asking about trains, buses, rental cars, fuel and parking."
    }
  },
  /* Day 08 word list (train tickets, seats, buses, tolls, parking) — the 🎧 Quick Listen pool */
  pairs: [
    { id: 1,  ko: "기차표",       rom: "gichapyo",        en: "Train ticket" },
    { id: 2,  ko: "편도로",       rom: "pyeondoro",       en: "One-way" },
    { id: 3,  ko: "왕복으로",     rom: "wangbogeuro",     en: "Round trip" },
    { id: 4,  ko: "창가 자리로",  rom: "changga jariro",  en: "Window seat" },
    { id: 5,  ko: "KTX로",        rom: "KTX-ro",          en: "By KTX" },
    { id: 6,  ko: "승강장",       rom: "seunggangjang",   en: "Platform" },
    { id: 7,  ko: "환승",         rom: "hwanseung",       en: "Transfer" },
    { id: 8,  ko: "고속버스",     rom: "gosokbeoseu",     en: "Express bus" },
    { id: 9,  ko: "휴게소",       rom: "hyugeso",         en: "Rest area" },
    { id: 10, ko: "수수료",       rom: "susuryo",         en: "Fee" },
    { id: 11, ko: "주차장",       rom: "juchajang",       en: "Car park" },
    { id: 12, ko: "하이패스",     rom: "haipaeseu",       en: "Electronic toll tag" }
  ],
  /* 🧩 Sentence Builder — 8 real sentences from Day 08 v3 */
  sentences: [
    {
      id: 101, who: "you",
      ko: "제일 빠른 기차가 몇 시예요?",
      rom: "jeil ppareun gichaga myeot siyeyo?",
      en: "What time is the earliest train?",
      situation: "At the train station. Ask a staff member what time the earliest train is.",
      blocks: ["제일 빠른", "기차가", "몇 시예요?"]
    },
    {
      id: 102, who: "you",
      ko: "두 장이면 얼마예요?",
      rom: "du jangimyeon eolmayeyo?",
      en: "How much for two tickets?",
      situation: "At the ticket office. You need two tickets. Ask how much they are together.",
      blocks: ["두 장이면", "얼마예요?"]
    },
    {
      id: 103, who: "you",
      ko: "몇 번 승강장이에요?",
      rom: "myeot beon seunggangjangieyo?",
      en: "Which platform is it?",
      situation: "On the platform. Ask a staff member which platform your train leaves from.",
      blocks: ["몇 번", "승강장이에요?"]
    },
    {
      id: 104, who: "you",
      ko: "중간에 휴게소 들러요?",
      rom: "junggane hyugeso deulleoyo?",
      en: "Does it stop at a rest area?",
      situation: "On the express bus to Sokcho. Ask the driver whether the bus stops at a rest area.",
      blocks: ["중간에", "휴게소", "들러요?"]
    },
    {
      id: 105, who: "you",
      ko: "다음 차로 바꿀 수 있어요?",
      rom: "daeum charo bakkul su isseoyo?",
      en: "Can I change to the next one?",
      situation: "You missed your train. Ask the ticket office if you can change to the next departure.",
      blocks: ["다음 차로", "바꿀 수", "있어요?"]
    },
    {
      id: 106, who: "you",
      ko: "여기에 흠집이 있어요.",
      rom: "yeogie heumjibi isseoyo.",
      en: "There’s a scratch here.",
      situation: "At the rental car pick-up. Point to a scratch on the car and tell the staff.",
      blocks: ["여기에", "흠집이", "있어요."]
    },
    {
      id: 107, who: "you",
      ko: "이 차에 무슨 기름 넣어요?",
      rom: "i chae museun gireum neoeoyo?",
      en: "What fuel does this car take?",
      situation: "At the petrol station. Ask the staff which fuel this car takes.",
      blocks: ["이 차에", "무슨 기름", "넣어요?"]
    },
    {
      id: 108, who: "you",
      ko: "주차 등록해 주세요.",
      rom: "jucha deungnokhae juseyo.",
      en: "Please validate my parking.",
      situation: "At the car park counter. Show your ticket and ask for parking validation.",
      blocks: ["주차", "등록해", "주세요."]
    }
  ],
  /* 🎯 Real Seoul Mission — checked on the spot; saved on this device as sq-d08-mission-v1 */
  missions: [
    { text: "Find your KTX로 platform on the station board!", audioId: 103 },
    { text: "Spot 1 Korean sign you can read without Google Translate" }
  ]
};

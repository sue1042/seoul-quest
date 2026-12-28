/* SEOUL QUEST · Day 06 data (source: SEOUL_QUEST Day 06 v3 PDF, NBSP normalised to plain spaces) */
window.SEOUL_QUEST = {
  day: "06",
  storageKey: "sq-d06-v2",
  audioPrefix: "audio/day06_",
  hero: {
    eyebrow: "Day 06 / River & Sky",
    heading: "FROM THE HAN<br>TO THE SKY",
    hand: "Bikes, ramyeon & Seoul Sky",
    blurb: "Practice rental, delivery and facility signs from Yeouido Hangang Park to COEX and Seoul Sky.",
    route: "Yeouido Hangang Park → Cruise pier → COEX → Jamsil & Seoul Sky"
  },
  games: ["listen", "build", "wordpath"],
  copy: {
    listen: {
      sideText: "Hear each word and pick its meaning — rental, delivery, ramyeon and cruise words.",
      noteTitle: "5 words per round from your Day 06 book",
      noteText: "Bike rental, delivery, ramyeon and cruise words from Hangang Park to Seoul Sky."
    },
    build: {
      sideText: "Read the situation and build what you would really say.",
      noteTitle: "5 sentences per round from your Day 06 book",
      noteText: "Rentals, cooking ramyeon, cruise tickets and photos at Seokchon Lake."
    }
  },
  /* Day 06 word list (rental, delivery, ramyeon, cruise) — the 🎧 Quick Listen pool */
  pairs: [
    { id: 1,  ko: "대여",         rom: "daeyeo",              en: "Rental" },
    { id: 2,  ko: "반납",         rom: "bannap",              en: "Return" },
    { id: 3,  ko: "신분증",       rom: "sinbunjeung",         en: "ID card" },
    { id: 4,  ko: "이용권",       rom: "iyonggwon",           en: "Pass" },
    { id: 5,  ko: "추가 요금",    rom: "chuga yogeum",        en: "Extra charge" },
    { id: 6,  ko: "배달존",       rom: "baedaljon",           en: "Pickup zone" },
    { id: 7,  ko: "최소 주문 금액", rom: "choeso jumun geumaek", en: "Minimum order" },
    { id: 8,  ko: "용기",         rom: "yonggi",              en: "Bowl" },
    { id: 9,  ko: "조리기",       rom: "jorigi",              en: "Cooker" },
    { id: 10, ko: "스프",         rom: "seupeu",              en: "Seasoning" },
    { id: 11, ko: "뜨거운 물",    rom: "tteugeoun mul",       en: "Hot water" },
    { id: 12, ko: "매진",         rom: "maejin",              en: "Sold out" }
  ],
  /* 🔤 Word Path words (8) — 4×4 syllable grid, path = adjacent cell indexes (row-major 0–15); audio reuses the same id */
  wordpath: [
    { id: 3, ko: "신분증", rom: "sinbunjeung", en: "ID card", path: [11, 10, 14], grid: ["최", "가", "이", "배", "문", "요", "소", "리", "기", "납", "분", "신", "금", "대", "증", "주"] },
    { id: 4, ko: "이용권", rom: "iyonggwon", en: "Pass", path: [6, 7, 11], grid: ["대", "리", "분", "문", "달", "기", "이", "용", "뜨", "소", "추", "권", "진", "신", "여", "매"] },
    { id: 5, ko: "추가 요금", rom: "chuga yogeum", en: "Extra charge", path: [12, 8, 4, 0], grid: ["금", "조", "분", "매", "요", "기", "배", "문", "가", "권", "납", "존", "추", "주", "진", "이"] },
    { id: 6, ko: "배달존", rom: "baedaljon", en: "Pickup zone", path: [11, 7, 3], grid: ["증", "조", "소", "존", "주", "운", "거", "달", "대", "액", "가", "배", "매", "추", "납", "금"] },
    { id: 9, ko: "조리기", rom: "jorigi", en: "Cooker", path: [7, 11, 10], grid: ["물", "소", "금", "이", "프", "여", "증", "조", "최", "납", "기", "리", "뜨", "액", "신", "매"] },
    { id: 11, ko: "뜨거운 물", rom: "tteugeoun mul", en: "Hot water", path: [12, 8, 4, 0], grid: ["물", "이", "금", "매", "운", "소", "진", "최", "거", "달", "액", "문", "뜨", "가", "조", "분"] },
    { id: 2, ko: "반납", rom: "bannap", en: "Return", path: [14, 10], grid: ["분", "물", "대", "금", "권", "거", "진", "달", "추", "최", "납", "존", "리", "주", "반", "요"] },
    { id: 12, ko: "매진", rom: "maejin", en: "Sold out", path: [14, 13], grid: ["신", "반", "배", "이", "물", "뜨", "여", "주", "가", "조", "운", "스", "용", "진", "매", "최"] }
  ],
  /* 🧩 Sentence Builder sentences (8) — Day 06 v3 (includes 용기에 스프를 넣어요.) */
  sentences: [
    {
      id: 101, who: "you",
      ko: "몇 시까지 반납해야 돼요?",
      rom: "myeot sikkaji bannapaeya dwaeyo?",
      en: "By what time must I return it?",
      situation: "At a bike rental point near Hangang Park. Ask what time you must return the bike.",
      blocks: ["몇 시까지", "반납해야", "돼요?"]
    },
    {
      id: 102, who: "you",
      ko: "다른 곳에 반납해도 돼요?",
      rom: "dareun gose bannaphaedo dwaeyo?",
      en: "Can I return it somewhere else?",
      situation: "You want to ride the bike to another park. Ask whether you can return it elsewhere.",
      blocks: ["다른 곳에", "반납해도", "돼요?"]
    },
    {
      id: 103, who: "staff",
      ko: "어디 계세요?",
      rom: "eodi gyeseyo?",
      en: "Where are you?",
      situation: "Your food delivery arrives at the park. The driver calls and asks where you are.",
      blocks: ["어디", "계세요?"]
    },
    {
      id: 104, who: "you",
      ko: "용기에 스프를 넣어요.",
      rom: "yonggie seupeureul neoeoyo.",
      en: "Put the seasoning into the bowl.",
      situation: "At the Hangang ramyeon cooker. Say that you put the seasoning into the bowl.",
      blocks: ["용기에", "스프를", "넣어요."]
    },
    {
      id: 105, who: "you",
      ko: "버튼을 누르면 돼요.",
      rom: "beoteuneul nureumyeon dwaeyo.",
      en: "Just press the button.",
      situation: "A friend asks how to start the ramyeon cooker. Tell them to just press the button.",
      blocks: ["버튼을", "누르면", "돼요."]
    },
    {
      id: 106, who: "you",
      ko: "오늘 표 남아 있어요?",
      rom: "oneul pyo nama isseoyo?",
      en: "Are there tickets left today?",
      situation: "At the Han River cruise pier. Ask whether there are still tickets for today.",
      blocks: ["오늘", "표", "남아", "있어요?"]
    },
    {
      id: 107, who: "you",
      ko: "지하로 내려가면 돼요?",
      rom: "jiharo naeryeogamyeon dwaeyo?",
      en: "Do I go down to the basement?",
      situation: "Inside COEX. You are looking for Starfield Library and ask if you should go down.",
      blocks: ["지하로", "내려가면", "돼요?"]
    },
    {
      id: 108, who: "you",
      ko: "사진 한 장 찍어 주실래요?",
      rom: "sajin han jang jjigeo jusillaeyo?",
      en: "Would you take a photo of me?",
      situation: "At Seokchon Lake. Ask a passer-by to take one photo of you.",
      blocks: ["사진", "한 장", "찍어", "주실래요?"]
    }
  ],
  /* 🎯 Real Seoul Mission — checked on the spot; saved on this device as sq-d06-mission-v1 */
  missions: [
    { text: "Grab a new or limited snack (신상 과자) at GS25 or CU & rate it!" },
    { text: "Try instant ramyeon by the Han River — “용기에 스프를 넣어요.”", audioId: 104 }
  ]
};

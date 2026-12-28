/* SEOUL QUEST · Day 02 data (source: SEOUL_QUEST Day 02 v3 PDF, NBSP normalised to plain spaces) */
window.SEOUL_QUEST = {
  day: "02",
  storageKey: "sq-d02-v2",
  audioPrefix: "audio/day02_",
  hero: {
    eyebrow: "Day 02 / Traditional Seoul",
    heading: "TRADITIONAL<br>SEOUL",
    hand: "Palaces, hanok & cafés",
    blurb: "Practice the signs, colours and questions you need around the palaces, hanok lanes and cafés of old Seoul.",
    route: "Gwanghwamun → Gyeongbokgung → Bukchon → Insadong → Ikseondong"
  },
  games: ["listen", "build"],
  copy: {
    listen: {
      sideText: "Hear each word and pick its meaning — palace, station and hanok-lane words.",
      noteTitle: "5 words per round from your Day 02 book",
      noteText: "Station names, palace signs and hanok-lane words from Gyeongbokgung to Insadong."
    },
    build: {
      sideText: "Read the situation and build what you would really say.",
      noteTitle: "5 sentences per round from your Day 02 book",
      noteText: "Breakfast, palace permission, souvenir questions and a hanok-café order."
    }
  },
  /* Day 02 word list (signs, stations, hanok lanes) — the 🎧 Quick Listen pool */
  pairs: [
    { id: 1,  ko: "경복궁역",   rom: "gyeongbokgungyeok", en: "Gyeongbokgung Stn." },
    { id: 2,  ko: "광화문역",   rom: "gwanghwamunyeok",   en: "Gwanghwamun Stn." },
    { id: 3,  ko: "출구",       rom: "chulgu",            en: "Exit" },
    { id: 4,  ko: "방면",       rom: "bangmyeon",         en: "Direction" },
    { id: 5,  ko: "지하철",     rom: "jihacheol",         en: "Subway" },
    { id: 6,  ko: "매표소",     rom: "maepyoso",          en: "Ticket office" },
    { id: 7,  ko: "입구",       rom: "ipgu",              en: "Entrance" },
    { id: 8,  ko: "관람 안내",  rom: "gwallam annae",     en: "Visitor info" },
    { id: 9,  ko: "무료",       rom: "muryo",             en: "Free of charge" },
    { id: 10, ko: "한옥",       rom: "hanok",             en: "Traditional house" },
    { id: 11, ko: "골목",       rom: "golmok",            en: "Alley" },
    { id: 12, ko: "정숙",       rom: "jeongsuk",          en: "Be quiet" }
  ],
  /* 🧩 Sentence Builder — 8 real sentences from Day 02 v3 */
  sentences: [
    {
      id: 101, who: "you",
      ko: "이거 뭐 들어가요?",
      rom: "igeo mwo deureogayo?",
      en: "What is in this?",
      situation: "At a breakfast restaurant. Point to a dish and ask what is in it.",
      blocks: ["이거", "뭐", "들어가요?"]
    },
    {
      id: 102, who: "you",
      ko: "고기 빼 주세요.",
      rom: "gogi ppae juseyo.",
      en: "Please leave out the meat.",
      situation: "You do not eat meat. Ask the restaurant staff to leave the meat out.",
      blocks: ["고기", "빼", "주세요."]
    },
    {
      id: 103, who: "you",
      ko: "역에 어떻게 가요?",
      rom: "yeoge eotteoke gayo?",
      en: "How do I get to the station?",
      situation: "You are lost near Bukchon. Ask someone how to get to the station.",
      blocks: ["역에", "어떻게", "가요?"]
    },
    {
      id: 104, who: "you",
      ko: "몇 번 출구예요?",
      rom: "myeot beon chulgueyeyo?",
      en: "Which exit number?",
      situation: "You know the station name, but you need the exit number. Ask which exit it is.",
      blocks: ["몇 번", "출구예요?"]
    },
    {
      id: 105, who: "you",
      ko: "사진 찍어도 돼요?",
      rom: "sajin jjigeodo dwaeyo?",
      en: "Can I take a photo?",
      situation: "At Gyeongbokgung Palace. Ask a staff member whether you may take a photo.",
      blocks: ["사진", "찍어도", "돼요?"]
    },
    {
      id: 106, who: "staff",
      ko: "들어가지 마세요.",
      rom: "deureogaji maseyo.",
      en: "Please don’t go in.",
      situation: "In a quiet Bukchon alley. A resident tells you not to go in.",
      blocks: ["들어가지", "마세요."]
    },
    {
      id: 107, who: "you",
      ko: "이거 한국에서 만든 거예요?",
      rom: "igeo hangugeseo mandeun geoyeyo?",
      en: "Is this made in Korea?",
      situation: "At an Insadong craft shop. Ask whether this souvenir is made in Korea.",
      blocks: ["이거", "한국에서", "만든", "거예요?"]
    },
    {
      id: 108, who: "you",
      ko: "식혜 한 잔 주세요.",
      rom: "sikhye han jan juseyo.",
      en: "One cup of sikhye, please.",
      situation: "At a hanok café in Ikseondong. Order one cup of sweet rice drink.",
      blocks: ["식혜", "한 잔", "주세요."]
    }
  ],
  /* 🎯 Real Seoul Mission — checked on the spot; saved on this device as sq-d02-mission-v1 */
  missions: [
    { text: "Take a photo at Gyeongbokgung Palace with hanbok views", audioId: 105 },
    { text: "Ask someone “화장실이 어디예요?”" }
  ]
};

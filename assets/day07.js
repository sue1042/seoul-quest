/* SEOUL QUEST · Day 07 data (source: SEOUL_QUEST Day 07 v3 PDF, NBSP normalised to plain spaces) */
window.SEOUL_QUEST = {
  day: "07",
  storageKey: "sq-d07-v2",
  audioPrefix: "audio/day07_",
  hero: {
    eyebrow: "Day 07 / Leisure & Culture",
    heading: "PLAY & RELAX<br>LIKE A KOREAN",
    hand: "Jjimjilbang, noraebang & cinema",
    blurb: "Practice the signs and phrases for a Korean day of leisure: sauna, karaoke, arcade and a film.",
    route: "Jjimjilbang → Karaoke → Arcade → PC bang → Cinema"
  },
  games: ["balloon", "ox", "wheel"],
  copy: {
    balloon: {
      sideText: "Look for these words on leisure signs, lockers and cinema boards.",
      noteTitle: "6 words per round from your Day 07 book",
      noteText: "Sauna, karaoke, arcade and cinema words from your day of local leisure."
    },
    ox: {
      sideText: "Check the Korean word against its meaning — sauna, karaoke, arcade and cinema words.",
      noteTitle: "6 quick checks per round from your Day 07 book",
      noteText: "Sauna, karaoke, arcade and cinema words from your day of local leisure."
    },
    wheel: {
      sideText: "Give the wheel a spin, then listen to the word it lands on.",
      noteTitle: "12 words from your Day 07 book",
      noteText: "Sauna, karaoke, arcade and cinema words — spin, listen and read."
    }
  },
  /* 🎈 Balloon Pop · ⭕❌ Speed O/X words (12) — Day 07 v3 */
  words: [
    { id: 1,  ko: "찜질방",     rom: "jjimjilbang",           en: "Korean sauna" },
    { id: 2,  ko: "노래방",     rom: "noraebang",             en: "Karaoke" },
    { id: 3,  ko: "게임센터",   rom: "geimsenteo",            en: "Arcade" },
    { id: 4,  ko: "영화관",     rom: "yeonghwagwan",          en: "Cinema" },
    { id: 5,  ko: "사물함",     rom: "samulham",              en: "Locker" },
    { id: 6,  ko: "찜질복",     rom: "jjimjilbok",            en: "Sauna clothes" },
    { id: 7,  ko: "입장료",     rom: "ipjangnyo",             en: "Admission fee" },
    { id: 8,  ko: "후불",       rom: "hubul",                 en: "Pay later" },
    { id: 9,  ko: "식혜",       rom: "sikhye",                en: "Sweet rice drink" },
    { id: 10, ko: "동전교환기", rom: "dongjeongyohwangi",     en: "Coin changer" },
    { id: 11, ko: "인형뽑기",   rom: "inhyeongppopgi",        en: "Claw machine" },
    { id: 12, ko: "자막",       rom: "jamak",                 en: "Subtitles" }
  ],
  /* Day 07 conversation phrases — kept for mission audio references */
  pairs: [
    { id: 101, who: "you",   ko: "팔찌로 결제해요?",          rom: "paljjiro gyeoljehaeyo?",         en: "Do I pay with the wristband?" },
    { id: 102, who: "staff", ko: "팔찌 찍어 주세요.",         rom: "paljji jjigeo juseyo.",          en: "Please tap your wristband." },
    { id: 103, who: "staff", ko: "나가실 때 정산하시면 돼요.", rom: "nagasil ttae jeongsanhasimyeon dwaeyo.", en: "Pay for extras when you leave." },
    { id: 104, who: "you",   ko: "사물함이 안 열려요.",        rom: "samulhami an yeollyeoyo.",       en: "My locker won’t open." },
    { id: 105, who: "you",   ko: "수건 더 받을 수 있어요?",    rom: "sugeon deo badeul su isseoyo?",  en: "Can I get another towel?" },
    { id: 106, who: "you",   ko: "마이크 소리가 안 나와요.",   rom: "maikeu soriga an nawayo.",       en: "The microphone has no sound." },
    { id: 107, who: "you",   ko: "동전은 어디서 바꿔요?",      rom: "dongjeoneun eodiseo bakkwoyo?",  en: "Where can I exchange coins?" },
    { id: 108, who: "you",   ko: "영어 자막 있어요?",          rom: "yeongeo jamak isseoyo?",         en: "Are there English subtitles?" }
  ],
  /* 🎯 Real Seoul Mission — checked on the spot; saved on this device as sq-d07-mission-v1 */
  missions: [
    { text: "Fold a lamb-head towel at the jjimjilbang & try sikhye + egg", audioId: 9 },
    { text: "Sing 1 song at a coin noraebang", audioId: 107 }
  ]
};

/* SEOUL QUEST · Day 04 data (source: SEOUL_QUEST Day 04 v3 PDF, NBSP normalised to plain spaces) */
window.SEOUL_QUEST = {
  day: "04",
  storageKey: "sq-d04-v2",
  audioPrefix: "audio/day04_",
  hero: {
    eyebrow: "Day 04 / Street Style & K-Culture",
    heading: "STREET STYLE<br>& K-CULTURE",
    hand: "Cafés, four-cut photos & Korean BBQ",
    blurb: "Practice directions, café questions and a real Korean BBQ conversation in your own neighbourhood.",
    route: "Your neighbourhood → Café → Four-cut photos → Korean BBQ"
  },
  games: ["match", "balloon", "openbox"],
  copy: {
    match: {
      sideText: "Tap a Hangul card to hear it, then find its English match.",
      noteTitle: "8 pairs from your Day 04 book",
      noteText: "A real Korean BBQ conversation, from the first greeting to the last thank-you.",
      setupText: "Eight Day 04 pairs from your book. Flip two cards and match each Korean phrase with its English meaning."
    },
    balloon: {
      sideText: "Look for these words on street signs, café counters and the BBQ table.",
      noteTitle: "12 words from your Day 04 book",
      noteText: "Directions, street-shopping words and Korean BBQ dishes from your neighbourhood day."
    },
    openbox: {
      sideText: "Open each box, hear the Korean, and read the romanisation and English.",
      noteTitle: "12 words from your Day 04 book",
      noteText: "Directions, shopping words and Korean BBQ dishes — tap a box to open it."
    }
  },
  /* 🃏 Pair Match — 8 BBQ conversation phrases from Day 04 v3 (includes 조금 더 구워 드세요.) */
  pairs: [
    { id: 101, who: "staff", ko: "몇 분이세요?",        rom: "myeot buniseyo?",        en: "How many people?" },
    { id: 102, who: "you",   ko: "두 명이요.",          rom: "du myeongiyo.",          en: "Two people." },
    { id: 103, who: "you",   ko: "삼겹살 2인분이요.",   rom: "samgyeopsal iinbuniyo.", en: "Two servings of pork belly." },
    { id: 104, who: "staff", ko: "반찬은 셀프예요.",    rom: "banchaneun selpeuyeyo.", en: "Side dishes are self-service." },
    { id: 105, who: "staff", ko: "조금 더 구워 드세요.", rom: "jogeum deo guwo deuseyo.", en: "Grill it a little longer." },
    { id: 106, who: "you",   ko: "불판 좀 갈아 주실래요?", rom: "bulpan jom gara jusillaeyo?", en: "Could you change the grill plate?" },
    { id: 107, who: "you",   ko: "계산할게요.",         rom: "gyesanhalgeyo.",         en: "I would like to pay." },
    { id: 108, who: "you",   ko: "잘 먹었습니다.",      rom: "jal meogeotseumnida.",   en: "Thank you for the meal." }
  ],
  /* 🎈 Balloon Pop words (12) — Day 04 v3 */
  words: [
    { id: 1,  ko: "숲길",       rom: "supgil",        en: "Forest path" },
    { id: 2,  ko: "오른쪽",     rom: "oreunjjok",     en: "Right" },
    { id: 3,  ko: "왼쪽",       rom: "oenjjok",       en: "Left" },
    { id: 4,  ko: "직진",       rom: "jikjin",        en: "Straight ahead" },
    { id: 5,  ko: "건너편",     rom: "geonneopyeon",  en: "Opposite side" },
    { id: 6,  ko: "노점",       rom: "nojeom",        en: "Street stall" },
    { id: 7,  ko: "삼겹살",     rom: "samgyeopsal",   en: "Pork belly" },
    { id: 8,  ko: "목살",       rom: "moksal",        en: "Pork shoulder" },
    { id: 9,  ko: "반찬",       rom: "banchan",       en: "Side dishes" },
    { id: 10, ko: "공깃밥",     rom: "gonggitbap",    en: "Bowl of rice" },
    { id: 11, ko: "탈의실",     rom: "taruisil",      en: "Fitting room" },
    { id: 12, ko: "인생네컷",   rom: "insaengnekeot", en: "Four-cut photos" }
  ],
  /* 🎯 Real Seoul Mission — checked on the spot; saved on this device as sq-d04-mission-v1 */
  missions: [
    { text: "Catch the BBQ tip “조금 더 구워 드세요.”", audioId: 105 },
    { text: "Watch 1 street busking song and clap!" }
  ]
};

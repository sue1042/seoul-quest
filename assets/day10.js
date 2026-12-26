/* SEOUL QUEST · Day 10 data (source: SEOUL_QUEST Day 10 v3 PDF, NBSP normalised to plain spaces) */
window.SEOUL_QUEST = {
  day: "10",
  storageKey: "sq-d10-v2",
  audioPrefix: "audio/day10_",
  hero: {
    eyebrow: "Day 10 / K-Beauty",
    heading: "YOUR K-BEAUTY<br>DAY",
    hand: "Consultation, haircut, colour & nails",
    blurb: "Practice asking about a consultation, a haircut, the total cost and aftercare in a Korean beauty salon or clinic.",
    route: "Appointment → Skin & hair → Hair salon → Personal colour → Nail studio"
  },
  games: ["match", "balloon", "flashcards"],
  copy: {
    match: {
      sideText: "Tap a Hangul card to hear it, then find its English match.",
      noteTitle: "8 pairs from your Day 10 book",
      noteText: "Real conversations at a K-beauty clinic and salon, from the first question to the total cost."
    },
    balloon: {
      sideText: "Look for these words at a beauty clinic, hair salon and nail studio.",
      noteTitle: "12 words from your Day 10 book",
      noteText: "Beauty services, consultations, costs and preferences from your K-beauty day."
    },
    flashcards: {
      sideText: "Tap a card to flip it over, then mark the cards you know.",
      noteTitle: "12 cards from your Day 10 book",
      noteText: "Beauty clinics, hair salons, consultation phrases and costs — flip and check."
    }
  },
  /* 🃏 Pair Match — 8 phrases from Day 10 v3 (includes 전체 비용이 얼마예요?) */
  pairs: [
    { id: 101, who: "staff", ko: "예약하셨어요?",            rom: "yeyakasyeosseoyo?",     en: "Do you have an appointment?" },
    { id: 102, who: "you",   ko: "아니요. 오늘 가능해요?",   rom: "aniyo. oneul ganeunghaeyo?", en: "No. Is today possible?" },
    { id: 103, who: "staff", ko: "시술받은 적 있으세요?",     rom: "sisulbadeun jeok isseuseyo?", en: "Have you had a procedure before?" },
    { id: 104, who: "you",   ko: "아니요, 처음이에요.",       rom: "aniyo, cheoeumieyo.",   en: "No, it is my first time." },
    { id: 105, who: "staff", ko: "얼마나 자를까요?",          rom: "eolmana jareulkkayo?",  en: "How much shall I cut?" },
    { id: 106, who: "you",   ko: "2센티 정도만요.",           rom: "i senti jeongdomanyo.", en: "Just about two centimetres." },
    { id: 107, who: "you",   ko: "전체 비용이 얼마예요?",     rom: "jeonche biyongi eolmayeyo?", en: "What is the total cost?" },
    { id: 108, who: "staff", ko: "모양은 어떻게 해 드릴까요?", rom: "moyangeun eotteoke hae deurilkkayo?", en: "What shape would you like?" }
  ],
  /* 🎈 Balloon Pop words (12) — Day 10 v3 (includes 전체 비용) */
  words: [
    { id: 1,  ko: "피부과",       rom: "pibugwa",             en: "Dermatology clinic" },
    { id: 2,  ko: "미용실",       rom: "miyongsil",           en: "Hair salon" },
    { id: 3,  ko: "퍼스널 컬러",  rom: "peoseuneol keolleo",  en: "Personal colour analysis" },
    { id: 4,  ko: "네일숍",       rom: "neilsyop",            en: "Nail salon" },
    { id: 5,  ko: "상담",         rom: "sangdam",             en: "Consultation" },
    { id: 6,  ko: "시술",         rom: "sisul",               en: "Procedure" },
    { id: 7,  ko: "부작용",       rom: "bujagyong",           en: "Side effect" },
    { id: 8,  ko: "전체 비용",    rom: "jeonche biyong",      en: "Total cost" },
    { id: 9,  ko: "주의사항",     rom: "juuisahang",          en: "Precautions" },
    { id: 10, ko: "앞머리",       rom: "apmeori",             en: "Fringe / bangs" },
    { id: 11, ko: "웜톤",         rom: "womton",              en: "Warm tone" },
    { id: 12, ko: "젤네일",       rom: "jelneil",             en: "Gel nails" }
  ],
  /* 🎯 Real Seoul Mission — checked on the spot; saved on this device as sq-d10-mission-v1 */
  missions: [
    { text: "Pick 1 bestseller sheet mask at Olive Young" },
    { text: "Ask staff “전체 비용이 얼마예요?”", audioId: 107 }
  ]
};

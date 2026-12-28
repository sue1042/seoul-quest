/* SEOUL QUEST · Day 12 data (source: SEOUL_QUEST Day 12 v3 PDF, NBSP normalised to plain spaces) */
window.SEOUL_QUEST = {
  day: "12",
  storageKey: "sq-d12-v2",
  audioPrefix: "audio/day12_",
  hero: {
    eyebrow: "Day 12 / Health & Safety",
    heading: "WHEN YOU<br>NEED HELP",
    hand: "Clinics, pharmacy, police & emergencies",
    blurb: "Practice reporting a lost item, describing how you feel and asking for help at a clinic, pharmacy or police station.",
    route: "Clinic → Pharmacy → Police station → Insurance desk"
  },
  games: ["ox", "build", "connect"],
  copy: {
    ox: {
      sideText: "Check the Korean word against its meaning — clinic, pharmacy and police words.",
      noteTitle: "6 quick checks per round from your Day 12 book",
      noteText: "Clinics, emergency services, pharmacy products and insurance words from Day 12."
    },
    build: {
      sideText: "Read the situation and build what you would really say when you need help.",
      noteTitle: "5 sentences per round from your Day 12 book",
      noteText: "Reporting a lost passport, describing symptoms and asking about insurance."
    },
    connect: {
      sideText: "Match each picture to the Korean word — clinics, pharmacy, police and insurance.",
      noteTitle: "5 pictures per round from your Day 12 book",
      noteText: "Clinics, pharmacy words, police station and insurance terms — connect each picture to its word."
    }
  },
  /* Day 12 word list — the ⭕❌ Speed O/X and 🔗 Picture Connect pool */
  pairs: [
    { id: 1,  ko: "내과",       rom: "naegwa",        en: "Internal medicine", pic: "🩺" },
    { id: 2,  ko: "치과",       rom: "chigwa",        en: "Dental clinic", pic: "🦷" },
    { id: 3,  ko: "안과",       rom: "angwa",         en: "Eye clinic", pic: "👁️" },
    { id: 4,  ko: "한의원",     rom: "haniwon",       en: "Korean medicine clinic", pic: "🌿" },
    { id: 5,  ko: "약국",       rom: "yakguk",        en: "Pharmacy", pic: "💊" },
    { id: 6,  ko: "경찰서",     rom: "gyeongchalseo", en: "Police station", pic: "🚓" },
    { id: 7,  ko: "응급실",     rom: "eunggeupsil",   en: "Emergency room", pic: "🚑" },
    { id: 8,  ko: "소화제",     rom: "sohwaje",       en: "Digestive aid", pic: "🤢" },
    { id: 9,  ko: "감기약",     rom: "gamgiyak",      en: "Cold medicine", pic: "🤧" },
    { id: 10, ko: "진통제",     rom: "jintongje",     en: "Pain reliever", pic: "🩹" },
    { id: 11, ko: "여행자 보험", rom: "yeohaengja boheom", en: "Travel insurance", pic: "🛡️" },
    { id: 12, ko: "진료기록",   rom: "jillyogirok",   en: "Medical records", pic: "📋" }
  ],
  /* 🧩 Sentence Builder — 8 real sentences from Day 12 v3 */
  sentences: [
    {
      id: 101, who: "you",
      ko: "여권을 잃어버렸어요.",
      rom: "yeogwoneul ireobeoryeosseoyo.",
      en: "I lost my passport.",
      situation: "At the police station. Tell the officer what you lost.",
      blocks: ["여권을", "잃어버렸어요."]
    },
    {
      id: 102, who: "staff", role: "Police officer",
      ko: "언제 잃어버렸어요?",
      rom: "eonje ireobeoryeosseoyo?",
      en: "When did you lose it?",
      situation: "At the police station. The officer asks when you lost it.",
      blocks: ["언제", "잃어버렸어요?"]
    },
    {
      id: 103, who: "staff", role: "Doctor",
      ko: "어디가 아프세요?",
      rom: "eodiga apeuseyo?",
      en: "Where does it hurt?",
      situation: "At the clinic. The doctor asks where it hurts.",
      blocks: ["어디가", "아프세요?"]
    },
    {
      id: 104, who: "you",
      ko: "속이 메스꺼워요.",
      rom: "sogi meseukkeowoyo.",
      en: "I feel nauseous.",
      situation: "At the clinic. Tell the doctor that you feel nauseous.",
      blocks: ["속이", "메스꺼워요."]
    },
    {
      id: 105, who: "staff", role: "Pharmacist",
      ko: "어떤 증상이 있으세요?",
      rom: "eotteon jeungsangi isseuseyo?",
      en: "What symptoms do you have?",
      situation: "At the pharmacy. The pharmacist asks what symptoms you have.",
      blocks: ["어떤", "증상이", "있으세요?"]
    },
    {
      id: 106, who: "you",
      ko: "이 약 어떻게 먹어요?",
      rom: "i yak eotteoke meogeoyo?",
      en: "How do I take this medicine?",
      situation: "At the pharmacy. Hold the medicine and ask the pharmacist how to take it.",
      blocks: ["이 약", "어떻게", "먹어요?"]
    },
    {
      id: 107, who: "you",
      ko: "여행자 보험도 돼요?",
      rom: "yeohaengja boheomdo dwaeyo?",
      en: "Do you accept travel insurance?",
      situation: "At the clinic reception. Ask whether they accept your travel insurance.",
      blocks: ["여행자", "보험도", "돼요?"]
    },
    {
      id: 108, who: "staff", role: "Hospital staff",
      ko: "네, 영어로 드릴 수 있어요.",
      rom: "ne, yeongeoro deuril su isseoyo.",
      en: "Yes, we can provide them in English.",
      situation: "At the clinic. You asked for medical records in English, and the staff answers.",
      blocks: ["네,", "영어로", "드릴 수", "있어요."]
    }
  ],
  /* 🎯 Real Seoul Mission — checked on the spot; saved on this device as sq-d12-mission-v1 */
  missions: [
    { text: "Spot a pharmacy “약” sign on the street", audioId: 5 },
    { text: "Spot emergency numbers 112 · 119 · 1330 once so you feel prepared!" }
  ]
};

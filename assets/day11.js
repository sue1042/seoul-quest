/* SEOUL QUEST · Day 11 data (source: SEOUL_QUEST Day 11 v3 PDF, NBSP normalised to plain spaces) */
window.SEOUL_QUEST = {
  day: "11",
  storageKey: "sq-d11-v2",
  audioPrefix: "audio/day11_",
  hero: {
    eyebrow: "Day 11 / Everyday Life",
    heading: "LIVE LIKE<br>A LOCAL",
    hand: "Supermarket, receipt & street food",
    blurb: "Practice shopping, answering the cashier and reading everyday signs like a local in Seoul.",
    route: "Supermarket → Checkout → Side-dish shop → Pojangmacha → Home"
  },
  games: ["build", "listen"],
  copy: {
    listen: {
      sideText: "Hear each word and pick its meaning — shop labels, receipts and recycling signs.",
      noteTitle: "5 words per round from your Day 11 book",
      noteText: "Labels, receipts, orders and recycling signs from your local day."
    },
    build: {
      sideText: "Read the situation and build what you would really say at the shop or on the phone.",
      noteTitle: "5 sentences per round from your Day 11 book",
      noteText: "Trying a sample, answering the cashier, a missing delivery and sorting waste."
    }
  },
  /* Day 11 word list (shop labels, receipts, orders, recycling) — the 🎧 Quick Listen pool */
  pairs: [
    { id: 1,  ko: "시식",       rom: "sisik",              en: "Food sample" },
    { id: 2,  ko: "할인",       rom: "harin",              en: "Discount" },
    { id: 3,  ko: "행사 상품",  rom: "haengsa sangpum",    en: "Promotional item" },
    { id: 4,  ko: "유통기한",   rom: "yutonggihan",        en: "Sell-by date" },
    { id: 5,  ko: "품절",       rom: "pumjeol",            en: "Sold out" },
    { id: 6,  ko: "포인트 적립", rom: "pointeu jeongnip",  en: "Earn points" },
    { id: 7,  ko: "현금영수증", rom: "hyeongeumyeongsujeung", en: "Cash receipt (for tax)" },
    { id: 8,  ko: "할인 쿠폰",  rom: "harin kupon",        en: "Discount coupon" },
    { id: 9,  ko: "합계",       rom: "hapgye",             en: "Total" },
    { id: 10, ko: "주문번호",   rom: "jumunbeonho",        en: "Order number" },
    { id: 11, ko: "냉장 보관",  rom: "naengjang bogwan",   en: "Keep refrigerated" },
    { id: 12, ko: "분리수거",   rom: "bullisugeo",         en: "Separate recycling" }
  ],
  /* 🧩 Sentence Builder — 8 real sentences from Day 11 v3 */
  sentences: [
    {
      id: 101, who: "you",
      ko: "이거 시식해도 돼요?",
      rom: "igeo sisikhaedo dwaeyo?",
      en: "Can I try this?",
      situation: "At the supermarket tasting corner. Point to the sample and ask if you may try it.",
      blocks: ["이거", "시식해도", "돼요?"]
    },
    {
      id: 102, who: "staff", role: "Cashier",
      ko: "포인트 적립하세요?",
      rom: "pointeu jeongniphaseyo?",
      en: "Would you like to earn points?",
      situation: "At the checkout. The cashier asks whether you want to collect points.",
      blocks: ["포인트", "적립하세요?"]
    },
    {
      id: 103, who: "you",
      ko: "적립 안 할게요.",
      rom: "jeongnip an halgeyo.",
      en: "I won’t collect points.",
      situation: "At the checkout. Tell the cashier you do not want to collect points.",
      blocks: ["적립", "안", "할게요."]
    },
    {
      id: 104, who: "you",
      ko: "유통기한이 언제까지예요?",
      rom: "yutonggihani eonjekkajiyeyo?",
      en: "When is the sell-by date?",
      situation: "At the supermarket. Hold a package and ask the staff when its sell-by date is.",
      blocks: ["유통기한이", "언제까지예요?"]
    },
    {
      id: 105, who: "staff", role: "Seller",
      ko: "네, 그냥 드시면 돼요.",
      rom: "ne, geunyang deusimyeon dwaeyo.",
      en: "Yes, you can eat it as it is.",
      situation: "At a side-dish shop. You ask if it is ready to eat, and the seller answers.",
      blocks: ["네,", "그냥", "드시면", "돼요."]
    },
    {
      id: 106, who: "you",
      ko: "하나 빠졌어요.",
      rom: "hana ppajyeosseoyo.",
      en: "One item is missing.",
      situation: "Your delivery arrived with one item missing. Tell the support staff.",
      blocks: ["하나", "빠졌어요."]
    },
    {
      id: 107, who: "you",
      ko: "환불받을 수 있어요?",
      rom: "hwanbulbadeul su isseoyo?",
      en: "Can I get a refund?",
      situation: "A different dish arrived. Ask the delivery support if you can get a refund.",
      blocks: ["환불받을", "수", "있어요?"]
    },
    {
      id: 108, who: "you",
      ko: "이건 어디에 버려요?",
      rom: "igeon eodie beoryeoyo?",
      en: "Where do I throw this away?",
      situation: "At your accommodation. Ask your host where to put out this rubbish.",
      blocks: ["이건", "어디에", "버려요?"]
    }
  ],
  /* 🎯 Real Seoul Mission — checked on the spot; saved on this device as sq-d11-mission-v1 */
  missions: [
    { text: "Check the total & change on a printed receipt", audioId: 9 },
    { text: "Decline a bag politely — “아니요, 괜찮아요.”" }
  ]
};

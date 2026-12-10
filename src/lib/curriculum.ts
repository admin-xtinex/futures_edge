export const curriculum = [
  {
    id: "m1",
    num: "01",
    title: "Cryptocurrency and Binance Fundamentals",
    hours: 1.5,
    lessons: [
      { id: "m1-l1", title: "What is Cryptocurrency?", duration: "8 min", objective: "Understand what cryptocurrency is.", video: "/videos/crypto-basics.mp4" },
      { id: "m1-l2", title: "Blockchain Basics", duration: "7 min", objective: "Learn how blockchain works.", video: "/videos/crypto-basics.mp4" },
      { id: "m1-l3", title: "What is Binance?", duration: "6 min", objective: "Know what Binance is.", video: "/videos/crypto-basics.mp4" },
      { id: "m1-l4", title: "Creating and Securing Your Account", duration: "10 min", objective: "Set up a secure account.", video: "/videos/crypto-basics.mp4" },
      { id: "m1-l5", title: "Understanding the Binance Interface", duration: "8 min", objective: "Navigate the interface.", video: "/videos/crypto-basics.mp4" },
      { id: "m1-l6", title: "Spot Trading vs Futures Trading", duration: "9 min", objective: "Understand the differences.", video: "/videos/crypto-basics.mp4" },
    ],
  },
  {
    id: "m2",
    num: "02",
    title: "Binance Futures Fundamentals",
    hours: 2,
    lessons: [
      { id: "m2-l1", title: "What are Futures Contracts?", duration: "8 min", objective: "Understand Futures contracts.", video: "/videos/long-short.mp4" },
      { id: "m2-l2", title: "Long and Short Positions", duration: "9 min", objective: "Know long and short.", video: "/videos/long-short.mp4" },
      { id: "m2-l3", title: "Leverage and Margin Explained", duration: "12 min", objective: "Understand leverage risks.", video: "/videos/leverage.mp4" },
      { id: "m2-l4", title: "Liquidation \u2014 What It Means", duration: "10 min", objective: "Understand liquidation.", video: "/videos/liquidation.mp4" },
      { id: "m2-l5", title: "Stop-Loss and Take-Profit", duration: "9 min", objective: "Set stop-loss orders.", video: "/videos/stop-loss.mp4" },
      { id: "m2-l6", title: "Position Sizing Basics", duration: "8 min", objective: "Calculate position size.", video: "/videos/leverage.mp4" },
    ],
  },
  {
    id: "m3",
    num: "03",
    title: "Simplified Scalping Fundamentals",
    hours: 1.5,
    lessons: [
      { id: "m3-l1", title: "What is Scalping?", duration: "7 min", objective: "Understand scalping.", video: "/videos/stop-loss.mp4" },
      { id: "m3-l2", title: "Reading Basic Price Action", duration: "10 min", objective: "Read price movements.", video: "/videos/long-short.mp4" },
      { id: "m3-l3", title: "Entry, Exit and Invalidation", duration: "12 min", objective: "Define entry and exit.", video: "/videos/stop-loss.mp4" },
      { id: "m3-l4", title: "Risk Management for Scalpers", duration: "9 min", objective: "Apply risk rules.", video: "/videos/leverage.mp4" },
      { id: "m3-l5", title: "Common Scalping Mistakes", duration: "8 min", objective: "Avoid common errors.", video: "/videos/liquidation.mp4" },
    ],
  },
  {
    id: "m4",
    num: "04",
    title: "Xora Platform Training",
    hours: 3,
    lessons: [
      { id: "m4-l1", title: "Introduction to Xora", duration: "8 min", objective: "Understand what Xora is.", video: "/videos/crypto-basics.mp4" },
      { id: "m4-l2", title: "Navigating the Xora Dashboard", duration: "10 min", objective: "Use the dashboard.", video: "/videos/crypto-basics.mp4" },
      { id: "m4-l3", title: "Understanding Signals", duration: "12 min", objective: "Read signals correctly.", video: "/videos/long-short.mp4" },
      { id: "m4-l4", title: "Confidence Levels Explained", duration: "8 min", objective: "Confidence is not win rate.", video: "/videos/leverage.mp4" },
      { id: "m4-l5", title: "Market Analysis Mode", duration: "10 min", objective: "Use analysis mode.", video: "/videos/crypto-basics.mp4" },
      { id: "m4-l6", title: "Manual Trade Handling Mode", duration: "10 min", objective: "Use manual mode.", video: "/videos/stop-loss.mp4" },
      { id: "m4-l7", title: "Automated Trading Mode", duration: "12 min", objective: "Understand automated risks.", video: "/videos/leverage.mp4" },
      { id: "m4-l8", title: "Risk Controls and Settings", duration: "9 min", objective: "Configure risk settings.", video: "/videos/liquidation.mp4" },
    ],
  },
  {
    id: "m5",
    num: "05",
    title: "Practical Training and Assessment",
    hours: 2,
    lessons: [
      { id: "m5-l1", title: "Building a Trade Plan", duration: "12 min", objective: "Create a trade plan.", video: "/videos/stop-loss.mp4" },
      { id: "m5-l2", title: "Simulation Practice", duration: "15 min", objective: "Practice in simulation.", video: "/videos/long-short.mp4" },
      { id: "m5-l3", title: "Reviewing Your Trades", duration: "10 min", objective: "Analyze past trades.", video: "/videos/leverage.mp4" },
      { id: "m5-l4", title: "Final Assessment", duration: "20 min", objective: "Complete the assessment.", video: "/videos/crypto-basics.mp4" },
    ],
  },
];

export function getLesson(moduleId: string, lessonId: string) {
  const mod = curriculum.find((m) => m.id === moduleId);
  if (!mod) return null;
  const lesson = mod.lessons.find((l) => l.id === lessonId);
  return lesson ? { ...lesson, module: mod } : null;
}

export function getNextLesson(moduleId: string, lessonId: string) {
  const mod = curriculum.find((m) => m.id === moduleId);
  if (!mod) return null;
  const idx = mod.lessons.findIndex((l) => l.id === lessonId);
  if (idx < mod.lessons.length - 1) return { moduleId, lessonId: mod.lessons[idx + 1].id };
  const nextMod = curriculum[curriculum.findIndex((m) => m.id === moduleId) + 1];
  if (nextMod) return { moduleId: nextMod.id, lessonId: nextMod.lessons[0].id };
  return null;
}

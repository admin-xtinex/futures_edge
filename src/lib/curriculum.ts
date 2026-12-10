export const curriculum = [
  {
    id: "m1",
    num: "01",
    title: "Cryptocurrency and Binance Fundamentals",
    hours: 1.5,
    lessons: [
      { id: "m1-l1", title: "What is Cryptocurrency?", duration: "8 min", objective: "Understand what cryptocurrency is and how it differs from traditional money." },
      { id: "m1-l2", title: "Blockchain Basics", duration: "7 min", objective: "Learn how blockchain technology works at a high level." },
      { id: "m1-l3", title: "What is Binance?", duration: "6 min", objective: "Know what Binance is and its role as a trading platform." },
      { id: "m1-l4", title: "Creating and Securing Your Account", duration: "10 min", objective: "Set up a Binance account with proper security practices." },
      { id: "m1-l5", title: "Understanding the Binance Interface", duration: "8 min", objective: "Navigate the Binance interface confidently." },
      { id: "m1-l6", title: "Spot Trading vs Futures Trading", duration: "9 min", objective: "Understand the key differences between spot and Futures." },
    ],
  },
  {
    id: "m2",
    num: "02",
    title: "Binance Futures Fundamentals",
    hours: 2,
    lessons: [
      { id: "m2-l1", title: "What are Futures Contracts?", duration: "8 min", objective: "Understand what a Futures contract is." },
      { id: "m2-l2", title: "Long and Short Positions", duration: "9 min", objective: "Know how long and short positions work." },
      { id: "m2-l3", title: "Leverage and Margin Explained", duration: "12 min", objective: "Understand leverage, margin, and their risks." },
      { id: "m2-l4", title: "Liquidation \u2014 What It Means", duration: "10 min", objective: "Understand liquidation and how to avoid it." },
      { id: "m2-l5", title: "Stop-Loss and Take-Profit", duration: "9 min", objective: "Learn how to set stop-loss and take-profit orders." },
      { id: "m2-l6", title: "Position Sizing Basics", duration: "8 min", objective: "Calculate appropriate position size based on risk." },
    ],
  },
  {
    id: "m3",
    num: "03",
    title: "Simplified Scalping Fundamentals",
    hours: 1.5,
    lessons: [
      { id: "m3-l1", title: "What is Scalping?", duration: "7 min", objective: "Understand the concept of scalping." },
      { id: "m3-l2", title: "Reading Basic Price Action", duration: "10 min", objective: "Identify basic price movements and patterns." },
      { id: "m3-l3", title: "Entry, Exit and Invalidation", duration: "12 min", objective: "Define clear entry, exit, and invalidation levels." },
      { id: "m3-l4", title: "Risk Management for Scalpers", duration: "9 min", objective: "Apply risk rules specific to short-term trading." },
      { id: "m3-l5", title: "Common Scalping Mistakes", duration: "8 min", objective: "Recognize and avoid frequent beginner errors." },
    ],
  },
  {
    id: "m4",
    num: "04",
    title: "Xora Platform Training",
    hours: 3,
    lessons: [
      { id: "m4-l1", title: "Introduction to Xora", duration: "8 min", objective: "Understand what Xora is and what it does." },
      { id: "m4-l2", title: "Navigating the Xora Dashboard", duration: "10 min", objective: "Find your way around the Xora interface." },
      { id: "m4-l3", title: "Understanding Signals", duration: "12 min", objective: "Read and interpret Xora signals correctly." },
      { id: "m4-l4", title: "Confidence Levels Explained", duration: "8 min", objective: "Know that confidence is not a win probability." },
      { id: "m4-l5", title: "Market Analysis Mode", duration: "10 min", objective: "Use the Market Analysis features." },
      { id: "m4-l6", title: "Manual Trade Handling Mode", duration: "10 min", objective: "Use manual trade handling tools." },
      { id: "m4-l7", title: "Automated Trading Mode", duration: "12 min", objective: "Understand automated mode and its risks." },
      { id: "m4-l8", title: "Risk Controls and Settings", duration: "9 min", objective: "Configure risk settings in Xora." },
    ],
  },
  {
    id: "m5",
    num: "05",
    title: "Practical Training and Assessment",
    hours: 2,
    lessons: [
      { id: "m5-l1", title: "Building a Trade Plan", duration: "12 min", objective: "Create a structured trade plan." },
      { id: "m5-l2", title: "Simulation Practice", duration: "15 min", objective: "Practice in a simulated environment." },
      { id: "m5-l3", title: "Reviewing Your Trades", duration: "10 min", objective: "Analyze past trades for improvement." },
      { id: "m5-l4", title: "Final Assessment", duration: "20 min", objective: "Complete the course assessment." },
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

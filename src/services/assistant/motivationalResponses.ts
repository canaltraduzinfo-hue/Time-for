export const getMotivationalMessage = (context?: string): string => {
  const messages = [
    "Reflection leads to clarity.",
    "Small progress every day creates transformation.",
    "Take a moment to breathe.",
    "Your energy flows where your intention goes.",
    "Every step forward is a step toward your true self.",
    "Embrace the stillness within.",
    "Awareness is the first step to evolution.",
    "Listen to the silence; it has much to say.",
    "You are exactly where you need to be.",
    "Growth is a spiral, not a straight line."
  ];
  
  // Later we can use context to return specific messages
  const randomIndex = Math.floor(Math.random() * messages.length);
  return messages[randomIndex];
};

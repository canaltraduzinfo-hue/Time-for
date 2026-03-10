export const analyzeReflection = (content: string): string => {
  // In the future, this could use an LLM or NLP to analyze the text.
  // For now, we provide a supportive, wise response based on length or keywords.
  
  const text = content.toLowerCase();

  if (text.length < 20) {
    return "A brief thought. Sometimes, the most profound truths are simple. Keep exploring this feeling.";
  }
  
  if (text.includes("grateful") || text.includes("thank") || text.includes("appreciate")) {
    return "Gratitude is a powerful frequency. It opens the heart to receive more abundance.";
  }
  
  if (text.includes("hard") || text.includes("difficult") || text.includes("challenge") || text.includes("struggle")) {
    return "Challenges are merely the friction needed for growth. You are building resilience.";
  }

  if (text.includes("happy") || text.includes("joy") || text.includes("peace")) {
    return "It is beautiful to witness your peace. Hold onto this light and let it guide you.";
  }
  
  return "Thank you for sharing your truth. Every reflection deepens your connection to yourself.";
};

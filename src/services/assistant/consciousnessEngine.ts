import { getMotivationalMessage } from "./motivationalResponses";
import { analyzeReflection } from "./reflectionAnalyzer";
import { getDailySuggestion } from "./suggestionSystem";
import { rewardSystem } from "../rewardSystem";
import { userService } from "../userService";

export const chronosAssistant = {
  name: "Chronos",
  role: "Consciousness Guide",
  
  // Get a general motivational message
  getMotivation: (): string => {
    return getMotivationalMessage();
  },
  
  // Analyze a user's reflection and provide feedback
  processReflection: (content: string): string => {
    return analyzeReflection(content);
  },
  
  // Get a personalized daily suggestion based on progress and profile
  getGuidance: (): string => {
    const progress = rewardSystem.getProgress();
    const profile = userService.getProfile();
    return getDailySuggestion(progress, profile);
  },
  
  // Get a progress awareness message
  getProgressAwareness: (): string => {
    const progress = rewardSystem.getProgress();
    if (progress.currentLevel >= 3) {
      return `You have reached the level of ${progress.levelName}. Your dedication is manifesting real change.`;
    }
    return `You are currently at the ${progress.levelName} stage. Every action brings you closer to your higher self.`;
  }
};
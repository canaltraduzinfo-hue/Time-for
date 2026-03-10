import { UserProgressData } from "../rewardSystem";
import { UserProfileData } from "../userService";

export const getDailySuggestion = (progress: UserProgressData, profile: UserProfileData | null): string => {
  // Returns a suggestion based on user's progress and profile
  
  if (progress.daysActive === 1 && progress.reflectionsCompleted === 0) {
    return "Welcome to your journey. I suggest starting with a short reflection to set your intention for today.";
  }
  
  if (progress.frequenciesCompleted < progress.reflectionsCompleted) {
    return "You have been reflecting deeply. Perhaps it is time to balance your mind with a healing frequency.";
  }
  
  if (progress.reflectionsCompleted < progress.frequenciesCompleted) {
    return "Your energy is aligned. Take a moment to write down what you are feeling right now.";
  }
  
  if (profile?.intention === "Mindfulness") {
    return "Remember your intention of Mindfulness. Take three deep breaths before continuing your day.";
  }

  if (profile?.intention === "Productivity") {
    return "Focus your energy on what truly matters today. Let go of distractions.";
  }

  if (profile?.intention === "Balance") {
    return "Seek harmony in your actions. Do not overexert, but do not remain stagnant.";
  }

  if (profile?.intention === "Self-Knowledge") {
    return "Look inward. The answers you seek are already within you.";
  }
  
  return "Consistency is the key to evolution. Continue your daily practices.";
};

export interface UserProgressData {
  daysActive: number;
  reflectionsCompleted: number;
  frequenciesCompleted: number;
  currentLevel: number;
  levelName: string;
  currentPoints: number;
  pointsToNextLevel: number;
  recentActivity: ActivityItem[];
}

export interface ActivityItem {
  id: string;
  text: string;
  type: "reflection" | "frequency" | "streak";
  time: string;
}

const PROGRESS_DATA_KEY = "time_for_progress_data";

const LEVELS = [
  { level: 1, name: "Beginner", pointsRequired: 0 },
  { level: 2, name: "Awareness", pointsRequired: 100 },
  { level: 3, name: "Focus", pointsRequired: 300 },
  { level: 4, name: "Clarity", pointsRequired: 600 },
  { level: 5, name: "Mastery", pointsRequired: 1000 },
];

const getInitialProgress = (): UserProgressData => ({
  daysActive: 1,
  reflectionsCompleted: 0,
  frequenciesCompleted: 0,
  currentLevel: 1,
  levelName: "Beginner",
  currentPoints: 0,
  pointsToNextLevel: 100,
  recentActivity: [],
});

export const rewardSystem = {
  getProgress: (): UserProgressData => {
    try {
      const data = localStorage.getItem(PROGRESS_DATA_KEY);
      return data ? JSON.parse(data) : getInitialProgress();
    } catch (error) {
      console.error("Failed to get progress data:", error);
      return getInitialProgress();
    }
  },

  saveProgress: (data: UserProgressData) => {
    try {
      localStorage.setItem(PROGRESS_DATA_KEY, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error("Failed to save progress data:", error);
      return false;
    }
  },

  addPoints: (points: number, activityText: string, type: "reflection" | "frequency" | "streak") => {
    const progress = rewardSystem.getProgress();
    
    // Add points
    progress.currentPoints += points;
    
    // Check for level up
    let newLevel = progress.currentLevel;
    let newLevelName = progress.levelName;
    let newPointsToNextLevel = progress.pointsToNextLevel;

    for (let i = LEVELS.length - 1; i >= 0; i--) {
      if (progress.currentPoints >= LEVELS[i].pointsRequired) {
        newLevel = LEVELS[i].level;
        newLevelName = LEVELS[i].name;
        // If it's not the max level, set the next level requirement
        if (i < LEVELS.length - 1) {
          newPointsToNextLevel = LEVELS[i + 1].pointsRequired;
        } else {
          newPointsToNextLevel = progress.currentPoints; // Max level reached
        }
        break;
      }
    }

    progress.currentLevel = newLevel;
    progress.levelName = newLevelName;
    progress.pointsToNextLevel = newPointsToNextLevel;

    // Add activity
    const newActivity: ActivityItem = {
      id: Date.now().toString(),
      text: activityText,
      type,
      time: "Just now",
    };

    progress.recentActivity = [newActivity, ...progress.recentActivity].slice(0, 5); // Keep last 5

    rewardSystem.saveProgress(progress);
    return progress;
  },

  completeReflection: () => {
    const progress = rewardSystem.getProgress();
    progress.reflectionsCompleted += 1;
    rewardSystem.saveProgress(progress);
    return rewardSystem.addPoints(10, "Reflection Completed", "reflection");
  },

  completeFrequency: (frequencyName: string) => {
    const progress = rewardSystem.getProgress();
    progress.frequenciesCompleted += 1;
    rewardSystem.saveProgress(progress);
    return rewardSystem.addPoints(15, `Frequency ${frequencyName} Completed`, "frequency");
  }
};

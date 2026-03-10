export interface UserProfileData {
  name: string;
  intention: string;
  interactionPreference: "listen" | "read" | "";
  mainGoal: string;
}

const USER_DATA_KEY = "time_for_user_data";

export const userService = {
  saveProfile: (data: UserProfileData) => {
    try {
      localStorage.setItem(USER_DATA_KEY, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error("Failed to save user profile:", error);
      return false;
    }
  },

  getProfile: (): UserProfileData | null => {
    try {
      const data = localStorage.getItem(USER_DATA_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error("Failed to get user profile:", error);
      return null;
    }
  },

  clearProfile: () => {
    try {
      localStorage.removeItem(USER_DATA_KEY);
      return true;
    } catch (error) {
      console.error("Failed to clear user profile:", error);
      return false;
    }
  }
};

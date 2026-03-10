/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import WelcomeScreen from "./screens/WelcomeScreen";
import ProfileSetup, { UserProfileData } from "./screens/ProfileSetup";
import MainDashboard from "./screens/MainDashboard";
import ReflectionSession from "./screens/ReflectionSession";
import FrequenciesScreen from "./screens/FrequenciesScreen";
import ProgressScreen from "./screens/ProgressScreen";
import ChronosGuideScreen from "./screens/ChronosGuideScreen";
import { userService } from "./services/userService";
import { rewardSystem } from "./services/rewardSystem";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<"welcome" | "profile" | "dashboard" | "feature">("welcome");
  const [userData, setUserData] = useState<UserProfileData | null>(null);
  const [currentFeature, setCurrentFeature] = useState<string | null>(null);

  useEffect(() => {
    const savedProfile = userService.getProfile();
    if (savedProfile) {
      setUserData(savedProfile);
      setCurrentScreen("dashboard");
    }
  }, []);

  const handleStartJourney = () => {
    setCurrentScreen("profile");
  };

  const handleProfileComplete = (data: UserProfileData) => {
    userService.saveProfile(data);
    setUserData(data);
    setCurrentScreen("dashboard");
  };

  const handleNavigate = (route: string) => {
    if (route === "home") {
      setCurrentScreen("dashboard");
      setCurrentFeature(null);
    } else {
      setCurrentFeature(route);
      setCurrentScreen("feature");
    }
  };

  const handleSaveReflection = (data: any) => {
    console.log("Reflection saved:", data);
    rewardSystem.completeReflection();
  };

  const handleCompleteFrequency = (data: any) => {
    console.log("Frequency completed:", data);
    rewardSystem.completeFrequency(data.frequencyName);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-blue-500/30">
      {currentScreen === "welcome" && <WelcomeScreen onStart={handleStartJourney} />}
      {currentScreen === "profile" && <ProfileSetup onComplete={handleProfileComplete} />}
      {currentScreen === "dashboard" && userData && (
        <MainDashboard userData={userData} onNavigate={handleNavigate} />
      )}
      {currentScreen === "feature" && currentFeature === "reflection" && (
        <ReflectionSession 
          onBack={() => handleNavigate("home")} 
          onSaveReflection={handleSaveReflection} 
        />
      )}
      {currentScreen === "feature" && currentFeature === "frequencies" && (
        <FrequenciesScreen 
          onBack={() => handleNavigate("home")} 
          onComplete={handleCompleteFrequency} 
        />
      )}
      {currentScreen === "feature" && currentFeature === "progress" && (
        <ProgressScreen 
          onBack={() => handleNavigate("home")} 
        />
      )}
      {currentScreen === "feature" && currentFeature === "guide" && (
        <ChronosGuideScreen 
          onBack={() => handleNavigate("home")} 
          onNavigate={handleNavigate}
        />
      )}
      {currentScreen === "feature" && currentFeature !== "reflection" && currentFeature !== "frequencies" && currentFeature !== "progress" && currentFeature !== "guide" && (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-slate-950">
          <p className="text-blue-200/50 tracking-widest uppercase text-sm">
            Funcionalidade {currentFeature} em construção...
          </p>
          <button 
            onClick={() => handleNavigate("home")}
            className="px-6 py-2 mt-4 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-200 hover:bg-blue-500/20 transition-all"
          >
            Voltar para Dashboard
          </button>
        </div>
      )}
    </div>
  );
}

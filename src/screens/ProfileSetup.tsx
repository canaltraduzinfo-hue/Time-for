import { motion } from "motion/react";
import React, { useState } from "react";
import { Headphones, BookOpen } from "lucide-react";

// Interface para os dados do perfil do usuário
export interface UserProfileData {
  name: string;
  intention: string;
  interactionPreference: "listen" | "read" | "";
  mainGoal: string;
}

// Propriedades esperadas para o componente
interface UserProfileSetupProps {
  onComplete: (data: UserProfileData) => void;
}

export default function UserProfileSetup({ onComplete }: UserProfileSetupProps) {
  // Estado para armazenar os dados do formulário
  const [formData, setFormData] = useState<UserProfileData>({
    name: "",
    intention: "",
    interactionPreference: "",
    mainGoal: "",
  });

  const [isTransitioning, setIsTransitioning] = useState(false);

  // Opções de intenção
  const intentions = ["Productivity", "Mindfulness", "Balance", "Self-Knowledge"];

  // Manipulador para atualizar os campos de texto
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Manipulador para seleção de intenção
  const handleIntentionSelect = (intention: string) => {
    setFormData((prev) => ({ ...prev, intention }));
  };

  // Manipulador para preferência de interação
  const handleInteractionSelect = (preference: "listen" | "read") => {
    setFormData((prev) => ({ ...prev, interactionPreference: preference }));
  };

  // Manipulador para finalizar o perfil
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validação básica (opcional, mas recomendada)
    if (!formData.name.trim()) return;

    setIsTransitioning(true);
    
    // Simula um pequeno delay para a animação de saída antes de chamar o callback
    setTimeout(() => {
      onComplete(formData);
    }, 600);
  };

  // Verifica se o formulário está preenchido o suficiente para continuar
  const isFormValid = formData.name.trim().length > 0;

  return (
    <motion.div
      className="min-h-screen w-full bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 flex flex-col items-center py-12 px-6 overflow-y-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: isTransitioning ? 0 : 1, y: isTransitioning ? -20 : 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <div className="w-full max-w-md flex flex-col">
        
        {/* Cabeçalho */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-light tracking-wide text-white mb-2">
            Create Your Journey
          </h1>
          <p className="text-blue-200/60 text-sm font-light">
            This experience will be personalized for you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-10">
          
          {/* 1. Nome do Usuário */}
          <div className="flex flex-col gap-3">
            <label htmlFor="name" className="text-blue-100/90 text-sm font-medium tracking-wide">
              What is your name?
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full bg-blue-950/30 border border-blue-400/20 rounded-xl px-4 py-3 text-white placeholder:text-blue-200/30 focus:outline-none focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/50 transition-all"
              required
            />
          </div>

          {/* 2. Intenção Principal */}
          <div className="flex flex-col gap-3">
            <label className="text-blue-100/90 text-sm font-medium tracking-wide">
              What do you want to improve in your life?
            </label>
            <div className="flex flex-wrap gap-3">
              {intentions.map((intention) => (
                <button
                  key={intention}
                  type="button"
                  onClick={() => handleIntentionSelect(intention)}
                  className={`px-4 py-2 rounded-full text-sm transition-all duration-300 border ${
                    formData.intention === intention
                      ? "bg-blue-500/20 border-blue-400/50 text-white shadow-[0_0_15px_rgba(96,165,250,0.2)]"
                      : "bg-transparent border-blue-400/20 text-blue-200/60 hover:border-blue-400/40 hover:text-blue-100"
                  }`}
                >
                  {intention}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Preferência de Experiência */}
          <div className="flex flex-col gap-3">
            <label className="text-blue-100/90 text-sm font-medium tracking-wide">
              How would you like to interact?
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => handleInteractionSelect("listen")}
                className={`flex flex-col items-center justify-center gap-3 p-4 rounded-2xl border transition-all duration-300 ${
                  formData.interactionPreference === "listen"
                    ? "bg-blue-500/10 border-blue-400/50 text-white shadow-[0_0_15px_rgba(96,165,250,0.15)]"
                    : "bg-blue-950/20 border-blue-400/10 text-blue-200/50 hover:border-blue-400/30 hover:text-blue-200"
                }`}
              >
                <Headphones size={24} strokeWidth={1.5} />
                <span className="text-sm font-medium">Listen</span>
              </button>
              
              <button
                type="button"
                onClick={() => handleInteractionSelect("read")}
                className={`flex flex-col items-center justify-center gap-3 p-4 rounded-2xl border transition-all duration-300 ${
                  formData.interactionPreference === "read"
                    ? "bg-blue-500/10 border-blue-400/50 text-white shadow-[0_0_15px_rgba(96,165,250,0.15)]"
                    : "bg-blue-950/20 border-blue-400/10 text-blue-200/50 hover:border-blue-400/30 hover:text-blue-200"
                }`}
              >
                <BookOpen size={24} strokeWidth={1.5} />
                <span className="text-sm font-medium">Read</span>
              </button>
            </div>
          </div>

          {/* 4. Objetivo de Evolução */}
          <div className="flex flex-col gap-3">
            <label htmlFor="mainGoal" className="text-blue-100/90 text-sm font-medium tracking-wide">
              What is your main goal right now?
            </label>
            <input
              type="text"
              id="mainGoal"
              name="mainGoal"
              value={formData.mainGoal}
              onChange={handleChange}
              placeholder="E.g., Focus better at work..."
              className="w-full bg-blue-950/30 border border-blue-400/20 rounded-xl px-4 py-3 text-white placeholder:text-blue-200/30 focus:outline-none focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/50 transition-all"
            />
          </div>

          {/* 5. Botão de Continuar */}
          <div className="mt-8 mb-10">
            <button
              type="submit"
              disabled={!isFormValid}
              className={`w-full relative py-4 rounded-full transition-all duration-300 overflow-hidden group ${
                isFormValid 
                  ? "bg-blue-500/10 hover:bg-blue-500/20 border border-blue-400/30 cursor-pointer" 
                  : "bg-slate-800/30 border border-slate-700/30 text-slate-500 cursor-not-allowed"
              }`}
            >
              {isFormValid && (
                <div className="absolute inset-0 bg-blue-400/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              )}
              <span className={`relative font-medium tracking-wide ${isFormValid ? "text-blue-100" : ""}`}>
                Begin My Journey
              </span>
            </button>
          </div>

        </form>
      </div>
    </motion.div>
  );
}

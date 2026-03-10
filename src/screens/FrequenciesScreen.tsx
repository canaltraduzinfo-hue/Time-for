import { motion } from "motion/react";
import { useState, useEffect, useMemo } from "react";
import { ArrowLeft, CheckCircle2, Activity } from "lucide-react";
import AudioPlayer from "../components/AudioPlayer";
import frequenciesData from "../data/frequencies.json";
import { chronosAssistant } from "../services/assistant";

// Definição do tipo para as frequências
interface Frequency {
  id: string;
  name: string;
  hz: number;
  description: string;
}

interface FrequenciesScreenProps {
  onBack: () => void;
  // Preparado para sistema de recompensas futuro
  onComplete: (data: { frequencyId: string; frequencyName: string; timeListened: number }) => void;
}

export default function FrequenciesScreen({ onBack, onComplete }: FrequenciesScreenProps) {
  // Dados das frequências
  const frequencies: Frequency[] = frequenciesData;

  // Estados
  const [selectedFreq, setSelectedFreq] = useState<Frequency | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [assistantFeedback, setAssistantFeedback] = useState("");

  // Duração total simulada (5 minutos = 300 segundos)
  const duration = 300;

  // Efeito para simular o tempo de reprodução do áudio
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && currentTime < duration) {
      interval = setInterval(() => {
        setCurrentTime((prev) => prev + 1);
      }, 1000);
    } else if (currentTime >= duration && isPlaying) {
      // Quando o tempo acaba
      setIsPlaying(false);
      handleComplete();
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTime, duration]);

  // Manipuladores de ação
  const handlePlayPause = () => setIsPlaying(!isPlaying);
  
  const handleStop = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const handleSelectFrequency = (freq: Frequency) => {
    setSelectedFreq(freq);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleBackToList = () => {
    setIsPlaying(false);
    setSelectedFreq(null);
    setCurrentTime(0);
  };

  const handleComplete = () => {
    setIsCompleted(true);
    setAssistantFeedback(chronosAssistant.getMotivation());
    if (selectedFreq) {
      onComplete({ frequencyId: selectedFreq.id, frequencyName: selectedFreq.name, timeListened: currentTime });
    }
  };

  // Gerando ondas de fundo suaves (memoizado)
  const backgroundWaves = useMemo(() => {
    return Array.from({ length: 3 }).map((_, i) => ({
      id: i,
      scale: 1 + i * 0.5,
      opacity: 0.1 - i * 0.02,
      duration: 8 + i * 2,
    }));
  }, []);

  // Tela de Conclusão (Recompensa)
  if (isCompleted) {
    return (
      <motion.div
        className="relative flex flex-col items-center justify-center min-h-screen w-full bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 overflow-hidden px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Efeito de energia/brilho no fundo */}
        <motion.div 
          className="absolute w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div 
          className="relative z-10 flex flex-col items-center text-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
        >
          <div className="mb-6 text-blue-300">
            <CheckCircle2 size={80} strokeWidth={1} />
          </div>
          <h2 className="text-3xl font-light tracking-wide text-white mb-3">
            Frequency Completed
          </h2>
          <p className="text-blue-200/60 text-sm font-light tracking-wide mb-6">
            Your energy is now aligned.
            <br />
            <span className="text-blue-400/80 text-xs mt-2 block">
              +15 Evolution Points (Coming soon)
            </span>
          </p>

          {/* Feedback do Assistente */}
          <motion.div 
            className="bg-blue-950/40 border border-blue-400/20 rounded-2xl p-5 mb-10 max-w-sm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <p className="text-blue-100 text-sm font-light italic leading-relaxed">
              "{assistantFeedback}"
            </p>
            <p className="text-blue-400/60 text-xs mt-2 text-right">
              — {chronosAssistant.name}
            </p>
          </motion.div>

          <button
            onClick={onBack}
            className="px-8 py-3 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-100 hover:bg-blue-500/20 transition-all duration-300"
          >
            Return to Dashboard
          </button>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="relative flex flex-col min-h-screen w-full bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 overflow-hidden"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Ondas de Energia (Fundo) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center z-0">
        {backgroundWaves.map((wave) => (
          <motion.div
            key={wave.id}
            className="absolute rounded-full border border-blue-400/30 bg-blue-500/5"
            style={{
              width: "100vw",
              height: "100vw",
              maxWidth: "800px",
              maxHeight: "800px",
            }}
            animate={{
              scale: [wave.scale, wave.scale + 0.2, wave.scale],
              opacity: [wave.opacity, wave.opacity * 2, wave.opacity],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: wave.duration,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Botão Voltar */}
      <div className="relative z-10 pt-12 px-6">
        <button 
          onClick={selectedFreq ? handleBackToList : onBack}
          className="p-2 -ml-2 text-blue-200/60 hover:text-blue-100 transition-colors"
        >
          <ArrowLeft size={24} strokeWidth={1.5} />
        </button>
      </div>

      {/* Conteúdo Principal */}
      <div className="relative z-10 flex flex-col flex-1 w-full max-w-md mx-auto px-6 pt-6 pb-12">
        
        {!selectedFreq ? (
          /* LISTA DE FREQUÊNCIAS */
          <motion.div 
            className="flex flex-col h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="text-center mb-10">
              <h1 className="text-3xl font-light tracking-wide text-white mb-2">
                Daily Frequencies
              </h1>
              <p className="text-blue-200/60 text-sm font-light tracking-wide">
                Align your energy.
              </p>
            </div>

            <div className="flex flex-col gap-4 overflow-y-auto pb-10">
              {frequencies.map((freq, index) => (
                <motion.button
                  key={freq.id}
                  onClick={() => handleSelectFrequency(freq)}
                  className="group relative flex items-center justify-between p-5 rounded-2xl bg-blue-950/20 border border-blue-400/10 hover:border-blue-400/30 transition-all duration-300 text-left overflow-hidden"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Glow Hover */}
                  <div className="absolute inset-0 bg-blue-400/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10">
                    <h3 className="text-lg font-medium text-blue-50 tracking-wide mb-1">
                      {freq.name}
                    </h3>
                    <p className="text-xs text-blue-200/50 font-light">
                      {freq.description}
                    </p>
                  </div>
                  
                  <div className="relative z-10 flex flex-col items-end">
                    <span className="text-blue-300/80 font-mono text-sm tracking-widest">
                      {freq.hz} Hz
                    </span>
                    <Activity size={16} className="text-blue-400/40 mt-1" />
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          /* PLAYER DE ÁUDIO */
          <AudioPlayer 
            selectedFreq={selectedFreq}
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            onPlayPause={handlePlayPause}
            onStop={handleStop}
          />
        )}

      </div>
    </motion.div>
  );
}

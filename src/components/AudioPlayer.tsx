import { motion } from "motion/react";
import { Play, Pause, Square } from "lucide-react";

interface Frequency {
  id: string;
  name: string;
  hz: number;
  description: string;
}

interface AudioPlayerProps {
  selectedFreq: Frequency;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onPlayPause: () => void;
  onStop: () => void;
}

export default function AudioPlayer({
  selectedFreq,
  isPlaying,
  currentTime,
  duration,
  onPlayPause,
  onStop,
}: AudioPlayerProps) {
  // Formatador de tempo (MM:SS)
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <motion.div 
      className="flex flex-col h-full items-center justify-center"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Informações da Frequência */}
      <div className="text-center mb-16">
        <motion.div 
          className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-blue-500/10 border border-blue-400/20 mb-6 shadow-[0_0_30px_rgba(96,165,250,0.15)]"
          animate={{ 
            boxShadow: isPlaying 
              ? ["0 0 30px rgba(96,165,250,0.15)", "0 0 60px rgba(96,165,250,0.3)", "0 0 30px rgba(96,165,250,0.15)"] 
              : "0 0 30px rgba(96,165,250,0.15)"
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-2xl font-light text-blue-200 tracking-widest">
            {selectedFreq.hz}
          </span>
        </motion.div>
        <h2 className="text-3xl font-light tracking-wide text-white mb-2">
          {selectedFreq.name}
        </h2>
        <p className="text-blue-200/60 text-sm font-light tracking-wide">
          {selectedFreq.description}
        </p>
      </div>

      {/* Visualizador de Ondas Sonoras */}
      <div className="flex items-center justify-center gap-1 h-16 mb-12">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="w-1.5 bg-blue-400/60 rounded-full"
            animate={{ 
              height: isPlaying ? ["20%", `${Math.random() * 60 + 40}%`, "20%"] : "20%" 
            }}
            transition={{
              duration: isPlaying ? Math.random() * 0.5 + 0.5 : 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Tempo da Sessão */}
      <div className="flex flex-col items-center mb-12 w-full">
        <span className="text-xs text-blue-200/40 uppercase tracking-widest mb-3">
          Session Time
        </span>
        <div className="text-2xl font-mono font-light text-blue-100 tracking-wider">
          {formatTime(currentTime)} <span className="text-blue-400/40">/</span> {formatTime(duration)}
        </div>
        
        {/* Barra de Progresso */}
        <div className="w-full h-1 bg-blue-950/50 rounded-full mt-6 overflow-hidden">
          <motion.div 
            className="h-full bg-blue-400/60 rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${(currentTime / duration) * 100}%` }}
            transition={{ duration: 0.5, ease: "linear" }}
          />
        </div>
      </div>

      {/* Controles do Player */}
      <div className="flex items-center justify-center gap-8">
        <button
          onClick={onStop}
          className="p-4 rounded-full text-blue-200/50 hover:text-blue-200 hover:bg-blue-500/10 transition-all"
        >
          <Square size={24} fill="currentColor" />
        </button>
        
        <button
          onClick={onPlayPause}
          className="p-6 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-100 hover:bg-blue-500/30 hover:scale-105 transition-all shadow-[0_0_20px_rgba(96,165,250,0.2)]"
        >
          {isPlaying ? (
            <Pause size={32} fill="currentColor" />
          ) : (
            <Play size={32} fill="currentColor" className="ml-1" />
          )}
        </button>
        
        {/* Botão invisível para manter o alinhamento central do Play/Pause */}
        <div className="w-14 h-14" />
      </div>
    </motion.div>
  );
}

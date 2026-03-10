import { motion } from "motion/react";
import { useState, useEffect, useMemo } from "react";
import { ArrowLeft, BookOpen, Waves, TrendingUp, Sparkles } from "lucide-react";
import ChronosMascot from "../components/ChronosMascot";
import { chronosAssistant } from "../services/assistant";

interface GuideScreenProps {
  onBack: () => void;
  onNavigate: (route: string) => void;
}

export default function GuideScreen({ onBack, onNavigate }: GuideScreenProps) {
  // Estados do mascote e da tela
  const [expression, setExpression] = useState<"neutral" | "happy" | "thinking" | "excited">("neutral");
  const [message, setMessage] = useState("");
  const [isBlinking, setIsBlinking] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  // Inicializa com uma mensagem do assistente
  useEffect(() => {
    setMessage(`Hello, I'm ${chronosAssistant.name}.\n${chronosAssistant.getGuidance()}`);
  }, []);

  // Efeito de piscar os olhos aleatoriamente
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      // Não pisca se estiver com a expressão "happy" (olhos fechados em arco)
      if (expression !== "happy") {
        setIsBlinking(true);
        setTimeout(() => setIsBlinking(false), 150);
      }
    }, 3000 + Math.random() * 4000); // Entre 3 e 7 segundos

    return () => clearInterval(blinkInterval);
  }, [expression]);

  // Manipulador de ações dos botões
  const handleAction = (action: "reflection" | "frequencies" | "progress") => {
    if (isInteracting) return;
    setIsInteracting(true);

    // Reações do mascote baseadas na escolha
    if (action === "reflection") {
      setExpression("thinking");
      setMessage(chronosAssistant.getMotivation());
    } else if (action === "frequencies") {
      setExpression("happy");
      setMessage("Wonderful.\nLet's align your energy.");
    } else if (action === "progress") {
      setExpression("excited");
      setMessage(chronosAssistant.getProgressAwareness());
    }

    // Aguarda 2 segundos para o usuário ver a reação antes de navegar
    setTimeout(() => {
      onNavigate(action);
    }, 2500);
  };

  // Gerando posições aleatórias para as partículas de luz (memoizado)
  const particles = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      size: Math.random() * 3 + 1,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 4 + 4,
      delay: Math.random() * 2,
    }));
  }, []);

  return (
    <motion.div
      className="relative flex flex-col min-h-screen w-full bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 overflow-hidden"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Partículas de Luz (Fundo) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-blue-200/30"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              boxShadow: "0 0 10px 2px rgba(191, 219, 254, 0.2)",
            }}
            animate={{
              y: ["0%", "-30%", "0%"],
              opacity: [0.1, 0.6, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Botão Voltar */}
      <div className="relative z-10 pt-12 px-6">
        <button 
          onClick={onBack}
          disabled={isInteracting}
          className={`p-2 -ml-2 transition-colors ${
            isInteracting ? "text-blue-200/20 cursor-not-allowed" : "text-blue-200/60 hover:text-blue-100"
          }`}
        >
          <ArrowLeft size={24} strokeWidth={1.5} />
        </button>
      </div>

      {/* Conteúdo Principal */}
      <div className="relative z-10 flex flex-col flex-1 w-full max-w-md mx-auto px-6 pt-4 pb-12">
        
        {/* Área do Mascote */}
        <div className="flex-1 flex flex-col items-center justify-center min-h-[300px]">
          
          {/* Mascote Animado (Coruja) */}
          <ChronosMascot expression={expression} isBlinking={isBlinking} />

          {/* Balão de Mensagem */}
          <motion.div 
            className="relative bg-blue-950/40 border border-blue-400/20 rounded-2xl p-6 max-w-[85%] text-center shadow-lg backdrop-blur-sm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={message} // Força re-animação quando a mensagem muda
            transition={{ duration: 0.4 }}
          >
            {/* Triângulo do balão apontando para a coruja */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[12px] border-b-blue-400/20" />
            <div className="absolute -top-[10px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[10px] border-b-[#0f172a]" /> {/* Cor aproximada do fundo para cobrir a borda interna */}
            
            <p className="text-blue-50 font-light tracking-wide leading-relaxed whitespace-pre-line">
              {message}
            </p>
          </motion.div>
        </div>

        {/* Botões de Interação */}
        <div className="flex flex-col gap-3 mt-8">
          <motion.button
            onClick={() => handleAction("reflection")}
            disabled={isInteracting}
            className="group flex items-center p-4 rounded-2xl bg-blue-900/20 border border-blue-400/10 hover:bg-blue-800/30 hover:border-blue-400/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            whileTap={{ scale: 0.98 }}
          >
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-300 mr-4 group-hover:scale-110 transition-transform">
              <BookOpen size={20} />
            </div>
            <div className="text-left flex-1">
              <h3 className="text-sm font-medium text-blue-50 tracking-wide">Daily Reflection</h3>
              <p className="text-xs text-blue-200/50 mt-0.5">The guide suggests a reflection question.</p>
            </div>
          </motion.button>

          <motion.button
            onClick={() => handleAction("frequencies")}
            disabled={isInteracting}
            className="group flex items-center p-4 rounded-2xl bg-blue-900/20 border border-blue-400/10 hover:bg-blue-800/30 hover:border-blue-400/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            whileTap={{ scale: 0.98 }}
          >
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-300 mr-4 group-hover:scale-110 transition-transform">
              <Waves size={20} />
            </div>
            <div className="text-left flex-1">
              <h3 className="text-sm font-medium text-blue-50 tracking-wide">Listen to a Frequency</h3>
              <p className="text-xs text-blue-200/50 mt-0.5">The guide suggests a frequency to listen to.</p>
            </div>
          </motion.button>

          <motion.button
            onClick={() => handleAction("progress")}
            disabled={isInteracting}
            className="group flex items-center p-4 rounded-2xl bg-blue-900/20 border border-blue-400/10 hover:bg-blue-800/30 hover:border-blue-400/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            whileTap={{ scale: 0.98 }}
          >
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-300 mr-4 group-hover:scale-110 transition-transform">
              <TrendingUp size={20} />
            </div>
            <div className="text-left flex-1">
              <h3 className="text-sm font-medium text-blue-50 tracking-wide">Check Your Progress</h3>
              <p className="text-xs text-blue-200/50 mt-0.5">The guide shows the user's evolution.</p>
            </div>
          </motion.button>
        </div>

      </div>
    </motion.div>
  );
}

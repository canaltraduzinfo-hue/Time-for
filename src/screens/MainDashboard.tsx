import { motion } from "motion/react";
import { useMemo } from "react";
import { Brain, Waves, TrendingUp, Bird, Home, Settings } from "lucide-react";
import { UserProfileData } from "./ProfileSetup";

interface MainDashboardProps {
  userData: UserProfileData;
  onNavigate: (route: string) => void;
}

export default function MainDashboard({ userData, onNavigate }: MainDashboardProps) {
  // Gerando posições aleatórias para as partículas de energia (memoizado)
  const particles = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      size: Math.random() * 3 + 1,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2,
    }));
  }, []);

  // Dados dos cartões (preparados para expansão futura)
  const cards = [
    {
      id: "reflection",
      title: "Reflection",
      description: "Daily questions for self-awareness.",
      icon: <Brain size={28} strokeWidth={1.5} className="text-blue-200" />,
    },
    {
      id: "frequencies",
      title: "Frequencies",
      description: "Listen to daily healing frequencies.",
      icon: <Waves size={28} strokeWidth={1.5} className="text-blue-200" />,
    },
    {
      id: "progress",
      title: "Progress",
      description: "Track your personal evolution.",
      icon: <TrendingUp size={28} strokeWidth={1.5} className="text-blue-200" />,
    },
    {
      id: "guide",
      title: "Guide",
      description: "Interact with your intelligent mascot.",
      icon: <Bird size={28} strokeWidth={1.5} className="text-blue-200" />,
    },
  ];

  return (
    <motion.div
      className="relative flex flex-col min-h-screen w-full bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Partículas de Energia (Fundo) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-blue-300/20"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              boxShadow: "0 0 8px 1px rgba(147, 197, 253, 0.1)",
            }}
            animate={{
              y: ["0%", "-30%", "0%"],
              opacity: [0.1, 0.5, 0.1],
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

      {/* Conteúdo Principal */}
      <div className="relative z-10 flex flex-col flex-1 w-full max-w-md mx-auto px-6 pt-16 pb-24">
        
        {/* Topo: Saudação */}
        <motion.div 
          className="mb-10"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h1 className="text-3xl font-light tracking-wide text-white mb-1">
            Hello, {userData.name || "Traveler"}
          </h1>
          <p className="text-blue-200/60 text-sm font-light tracking-wide">
            Your journey continues.
          </p>
        </motion.div>

        {/* Área Central: Grid de Cartões */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 content-start">
          {cards.map((card, index) => (
            <motion.button
              key={card.id}
              onClick={() => onNavigate(card.id)}
              className="group relative flex flex-col items-start p-6 text-left rounded-3xl bg-blue-950/20 border border-blue-400/10 hover:border-blue-400/30 transition-all duration-300 overflow-hidden"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Efeito de Glow no Hover */}
              <div className="absolute inset-0 bg-blue-400/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 mb-4 p-3 rounded-2xl bg-blue-500/10 border border-blue-400/10">
                {card.icon}
              </div>
              
              <h2 className="relative z-10 text-lg font-medium text-blue-50 mb-1 tracking-wide">
                {card.title}
              </h2>
              
              <p className="relative z-10 text-xs text-blue-200/50 font-light leading-relaxed">
                {card.description}
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Rodapé: Barra de Navegação */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 z-20 flex justify-center pb-6 pt-4 px-6 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <div className="flex items-center justify-between w-full max-w-xs px-8 py-4 rounded-full bg-blue-950/40 border border-blue-400/10 backdrop-blur-md">
          <button 
            onClick={() => onNavigate("home")}
            className="text-blue-400 transition-colors"
          >
            <Home size={24} strokeWidth={1.5} />
          </button>
          
          <button 
            onClick={() => onNavigate("frequencies")}
            className="text-blue-200/40 hover:text-blue-200 transition-colors"
          >
            <Waves size={24} strokeWidth={1.5} />
          </button>
          
          <button 
            onClick={() => onNavigate("settings")}
            className="text-blue-200/40 hover:text-blue-200 transition-colors"
          >
            <Settings size={24} strokeWidth={1.5} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

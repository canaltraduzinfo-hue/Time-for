import { motion } from "motion/react";
import { useMemo, useState, useEffect } from "react";
import { ArrowLeft, Calendar, Brain, Waves, CheckCircle2, Flame } from "lucide-react";
import ProgressBar from "../components/ProgressBar";
import { rewardSystem, UserProgressData } from "../services/rewardSystem";
import { chronosAssistant } from "../services/assistant";

interface ProgressScreenProps {
  onBack: () => void;
}

export default function ProgressScreen({ onBack }: ProgressScreenProps) {
  const [progressData, setProgressData] = useState<UserProgressData | null>(null);
  const [assistantMessage, setAssistantMessage] = useState("");

  // Estado para controlar a animação dos números (contagem)
  const [animatedStats, setAnimatedStats] = useState({
    days: 0,
    reflections: 0,
    frequencies: 0,
    progressPercent: 0
  });

  // Carregar dados
  useEffect(() => {
    const data = rewardSystem.getProgress();
    setProgressData(data);
    setAssistantMessage(chronosAssistant.getProgressAwareness());
  }, []);

  // Efeito para animar os números quando a tela carrega
  useEffect(() => {
    if (!progressData) return;

    const duration = 1500; // 1.5 segundos
    const steps = 30;
    const interval = duration / steps;
    
    let currentStep = 0;
    
    // Evitar divisão por zero
    const targetPercent = progressData.pointsToNextLevel > 0 
      ? (progressData.currentPoints / progressData.pointsToNextLevel) * 100 
      : 100;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      // Função de easeOut para suavizar o final da animação
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setAnimatedStats({
        days: Math.round(progressData.daysActive * easeOut),
        reflections: Math.round(progressData.reflectionsCompleted * easeOut),
        frequencies: Math.round(progressData.frequenciesCompleted * easeOut),
        progressPercent: targetPercent * easeOut
      });

      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [progressData]);

  // Gerando posições aleatórias para as partículas de energia (memoizado)
  const particles = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      size: Math.random() * 2 + 1,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 5 + 5,
      delay: Math.random() * 2,
    }));
  }, []);

  // Cards de estatísticas
  const statCards = [
    {
      id: "days",
      title: "Days Active",
      value: `${animatedStats.days} Days`,
      icon: <Calendar size={24} className="text-blue-300" strokeWidth={1.5} />,
      delay: 0.1
    },
    {
      id: "reflections",
      title: "Reflections",
      value: `${animatedStats.reflections} Sessions`,
      icon: <Brain size={24} className="text-blue-300" strokeWidth={1.5} />,
      delay: 0.2
    },
    {
      id: "frequencies",
      title: "Frequencies",
      value: `${animatedStats.frequencies} Sessions`,
      icon: <Waves size={24} className="text-blue-300" strokeWidth={1.5} />,
      delay: 0.3
    }
  ];

  return (
    <motion.div
      className="relative flex flex-col min-h-screen w-full bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 overflow-hidden"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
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
              y: ["0%", "-20%", "0%"],
              opacity: [0.1, 0.4, 0.1],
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
          className="p-2 -ml-2 text-blue-200/60 hover:text-blue-100 transition-colors"
        >
          <ArrowLeft size={24} strokeWidth={1.5} />
        </button>
      </div>

      {/* Conteúdo Principal */}
      <div className="relative z-10 flex flex-col flex-1 w-full max-w-md mx-auto px-6 pt-2 pb-12 overflow-y-auto">
        
        {/* Topo: Título */}
        <motion.div 
          className="text-center mb-10"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-light tracking-wide text-white mb-2">
            Your Evolution
          </h1>
          <p className="text-blue-200/60 text-sm font-light tracking-wide">
            Every day is progress.
          </p>
        </motion.div>

        {/* Mensagem do Assistente */}
        {assistantMessage && (
          <motion.div 
            className="bg-blue-950/40 border border-blue-400/20 rounded-2xl p-5 mb-8 shadow-lg backdrop-blur-sm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <p className="text-blue-100 text-sm font-light italic leading-relaxed">
              "{assistantMessage}"
            </p>
            <p className="text-blue-400/60 text-xs mt-2 text-right">
              — {chronosAssistant.name}
            </p>
          </motion.div>
        )}

        {/* Nível de Evolução (Barra de Progresso) */}
        <motion.div 
          className="relative p-6 rounded-3xl bg-blue-950/30 border border-blue-400/20 shadow-[0_0_30px_rgba(30,58,138,0.15)] mb-8 backdrop-blur-sm overflow-hidden"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {/* Brilho sutil no fundo do card */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <div className="flex justify-between items-end mb-4">
              <div>
                <h3 className="text-xs text-blue-200/50 uppercase tracking-widest mb-1">
                  Evolution Level
                </h3>
                <div className="text-xl font-medium text-blue-50 tracking-wide">
                  Level {progressData?.currentLevel || 1} <span className="text-blue-400/60 font-light">— {progressData?.levelName || "Beginner"}</span>
                </div>
              </div>
              <div className="text-xs font-mono text-blue-300/60">
                {progressData?.currentPoints || 0} / {progressData?.pointsToNextLevel || 100}
              </div>
            </div>

            {/* Barra de Progresso Animada */}
            <ProgressBar percent={animatedStats.progressPercent} />
          </div>
        </motion.div>

        {/* Estatísticas Principais (Grid) */}
        <div className="grid grid-cols-1 gap-4 mb-10">
          {statCards.map((stat) => (
            <motion.div
              key={stat.id}
              className="flex items-center p-5 rounded-2xl bg-blue-950/20 border border-blue-400/10 backdrop-blur-sm"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: stat.delay + 0.3 }}
            >
              <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-400/10 mr-4">
                {stat.icon}
              </div>
              <div>
                <h4 className="text-xs text-blue-200/50 uppercase tracking-wider mb-1">
                  {stat.title}
                </h4>
                <div className="text-lg font-medium text-blue-50 tracking-wide">
                  {stat.value}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Histórico Recente */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <h3 className="text-sm font-medium text-blue-200/80 tracking-wide mb-4 px-2">
            Recent Activity
          </h3>
          
          <div className="flex flex-col gap-3">
            {progressData?.recentActivity.length === 0 && (
              <p className="text-sm text-blue-200/50 px-2">No recent activity.</p>
            )}
            {progressData?.recentActivity.map((activity, index) => (
              <motion.div 
                key={activity.id}
                className="flex items-start gap-3 p-4 rounded-2xl bg-slate-900/40 border border-blue-400/5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.8 + (index * 0.1) }}
              >
                <div className="mt-0.5">
                  {activity.type === "streak" ? (
                    <Flame size={16} className="text-orange-400/80" />
                  ) : (
                    <CheckCircle2 size={16} className="text-blue-400/80" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-blue-100 font-light tracking-wide">
                    {activity.text}
                  </p>
                  <p className="text-xs text-blue-200/40 mt-1">
                    {activity.time}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}

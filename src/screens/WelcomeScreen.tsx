import { motion } from "motion/react";
import { useState, useMemo } from "react";
import LanguageSelector from "../components/LanguageSelector";
import { useLanguage } from "../contexts/LanguageContext";

// Definindo as propriedades esperadas para o componente (preparando para navegação futura)
interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { t } = useLanguage();

  const handleStart = () => {
    setIsTransitioning(true);
    // Simula um tempo de transição antes de chamar a função de navegação
    setTimeout(() => {
      onStart();
    }, 800);
  };

  // Gerando posições aleatórias para as partículas de energia (memoizado para não recriar a cada render)
  const particles = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
    }));
  }, []);

  return (
    <motion.div
      className="relative flex flex-col items-center justify-center min-h-screen w-full bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: isTransitioning ? 0 : 1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Seletor de Idioma no Canto Superior Direito */}
      <div className="absolute top-6 right-6 z-50">
        <LanguageSelector />
      </div>

      {/* Partículas de Energia (Fundo) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-blue-300/30"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              boxShadow: "0 0 10px 2px rgba(147, 197, 253, 0.2)",
            }}
            animate={{
              y: ["0%", "-50%", "0%"],
              opacity: [0.2, 0.8, 0.2],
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

      {/* Conteúdo Principal */}
      <div className="relative z-10 flex flex-col items-center justify-between h-full py-20 max-w-md w-full px-6">
        
        {/* Cabeçalho / Logo */}
        <motion.div 
          className="flex flex-col items-center mt-10"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-5xl font-light tracking-[0.2em] text-white mb-3">
            TIME FOR
          </h1>
          <p className="text-blue-200/70 text-sm md:text-base tracking-widest font-light uppercase">
            {t("welcome")}
          </p>
        </motion.div>

        {/* Mascote (Coruja) */}
        <motion.div
          className="relative flex-1 flex items-center justify-center w-full my-12"
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Efeito de brilho atrás do mascote */}
          <div className="absolute w-48 h-48 bg-blue-500/20 rounded-full blur-3xl" />
          
          {/* Representação do Mascote - Usando um SVG customizado inspirado na referência */}
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
              {/* Corpo */}
              <path d="M140 100C140 133.137 122.091 160 100 160C77.9086 160 60 133.137 60 100C60 66.8629 77.9086 40 100 40C122.091 40 140 66.8629 140 100Z" fill="#7FA1C3"/>
              {/* Barriga */}
              <path d="M125 110C125 132.091 113.807 150 100 150C86.1929 150 75 132.091 75 110C75 87.9086 86.1929 70 100 70C113.807 70 125 87.9086 125 110Z" fill="#A8C5E5"/>
              {/* Olhos (Fundo Branco) */}
              <circle cx="82" cy="85" r="18" fill="white"/>
              <circle cx="118" cy="85" r="18" fill="white"/>
              {/* Íris (Dourada) */}
              <circle cx="82" cy="85" r="12" fill="#D4A373"/>
              <circle cx="118" cy="85" r="12" fill="#D4A373"/>
              {/* Pupilas */}
              <circle cx="82" cy="85" r="7" fill="#2A3B4C"/>
              <circle cx="118" cy="85" r="7" fill="#2A3B4C"/>
              {/* Brilho nos olhos */}
              <circle cx="79" cy="82" r="3" fill="white"/>
              <circle cx="115" cy="82" r="3" fill="white"/>
              {/* Bico */}
              <path d="M100 105L95 95H105L100 105Z" fill="#D4A373"/>
              {/* Sobrancelhas/Orelhas */}
              <path d="M50 50Q70 40 80 60" stroke="#4A6B8C" strokeWidth="8" strokeLinecap="round"/>
              <path d="M150 50Q130 40 120 60" stroke="#4A6B8C" strokeWidth="8" strokeLinecap="round"/>
              {/* Asas */}
              <path d="M60 100Q40 120 55 140" stroke="#688BAF" strokeWidth="12" strokeLinecap="round"/>
              <path d="M140 100Q160 120 145 140" stroke="#688BAF" strokeWidth="12" strokeLinecap="round"/>
            </svg>
          </div>
        </motion.div>

        {/* Botão de Ação */}
        <motion.div
          className="mb-10 w-full flex justify-center"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <button
            onClick={handleStart}
            className="group relative px-10 py-4 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-400/30 rounded-full transition-all duration-300 overflow-hidden"
          >
            {/* Efeito de Glow no Hover */}
            <div className="absolute inset-0 bg-blue-400/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <span className="relative text-blue-100 font-medium tracking-wide">
              {t("start")}
            </span>
          </button>
        </motion.div>

      </div>
    </motion.div>
  );
}

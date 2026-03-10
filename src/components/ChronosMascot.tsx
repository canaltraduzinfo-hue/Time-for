import { motion } from "motion/react";

interface ChronosMascotProps {
  expression: "neutral" | "happy" | "thinking" | "excited";
  isBlinking: boolean;
}

export default function ChronosMascot({ expression, isBlinking }: ChronosMascotProps) {
  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-48 h-48 flex items-center justify-center mb-8"
    >
      {/* Brilho ao redor do mascote */}
      <motion.div 
        className="absolute inset-0 bg-blue-400/20 rounded-full blur-2xl"
        animate={{ 
          scale: expression === "excited" ? [1, 1.2, 1] : 1,
          opacity: expression === "excited" ? [0.5, 0.8, 0.5] : 0.5
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      
      {/* SVG da Coruja Minimalista */}
      <svg viewBox="0 0 200 200" className="w-full h-full relative z-10 drop-shadow-xl">
        {/* Corpo */}
        <path d="M 60 100 C 60 45, 140 45, 140 100 C 140 155, 125 175, 100 175 C 75 175, 60 155, 60 100 Z" fill="#60a5fa" />
        
        {/* Barriga */}
        <path d="M 70 110 C 70 75, 130 75, 130 110 C 130 145, 115 165, 100 165 C 85 165, 70 145, 70 110 Z" fill="#bfdbfe" />
        
        {/* Asas */}
        <motion.path 
          d="M 60 100 C 40 110, 35 140, 50 155 C 65 145, 65 120, 60 100 Z" 
          fill="#3b82f6"
          animate={{ rotate: expression === "excited" ? [0, -15, 0] : 0 }}
          style={{ transformOrigin: "60px 100px" }}
          transition={{ duration: 0.5, repeat: expression === "excited" ? Infinity : 0 }}
        />
        <motion.path 
          d="M 140 100 C 160 110, 165 140, 150 155 C 135 145, 135 120, 140 100 Z" 
          fill="#3b82f6"
          animate={{ rotate: expression === "excited" ? [0, 15, 0] : 0 }}
          style={{ transformOrigin: "140px 100px" }}
          transition={{ duration: 0.5, repeat: expression === "excited" ? Infinity : 0 }}
        />
        
        {/* Orelhas/Penachos */}
        <path d="M 65 65 Q 50 30 85 55 Z" fill="#60a5fa" />
        <path d="M 135 65 Q 150 30 115 55 Z" fill="#60a5fa" />

        {/* Base dos Olhos */}
        <circle cx="80" cy="85" r="18" fill="#ffffff" />
        <circle cx="120" cy="85" r="18" fill="#ffffff" />

        {/* Pupilas e Expressões */}
        <motion.g
          animate={{ scaleY: isBlinking ? 0.1 : 1 }}
          style={{ transformOrigin: "100px 85px" }}
        >
          {expression === 'happy' ? (
            <>
              <path d="M 70 85 Q 80 75 90 85" fill="none" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
              <path d="M 110 85 Q 120 75 130 85" fill="none" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
            </>
          ) : expression === 'excited' ? (
            <>
              <circle cx="80" cy="85" r="12" fill="#1e3a8a" />
              <circle cx="120" cy="85" r="12" fill="#1e3a8a" />
              <circle cx="76" cy="81" r="4" fill="#ffffff" />
              <circle cx="116" cy="81" r="4" fill="#ffffff" />
              <circle cx="84" cy="89" r="2" fill="#ffffff" />
              <circle cx="124" cy="89" r="2" fill="#ffffff" />
            </>
          ) : expression === 'thinking' ? (
            <>
              <circle cx="75" cy="80" r="9" fill="#1e3a8a" />
              <circle cx="115" cy="80" r="9" fill="#1e3a8a" />
              <circle cx="73" cy="78" r="3" fill="#ffffff" />
              <circle cx="113" cy="78" r="3" fill="#ffffff" />
            </>
          ) : (
            // Neutral
            <>
              <circle cx="80" cy="85" r="10" fill="#1e3a8a" />
              <circle cx="120" cy="85" r="10" fill="#1e3a8a" />
              <circle cx="77" cy="82" r="3" fill="#ffffff" />
              <circle cx="117" cy="82" r="3" fill="#ffffff" />
            </>
          )}
        </motion.g>

        {/* Bico */}
        <path d="M 95 100 L 105 100 L 100 110 Z" fill="#fbbf24" />
      </svg>
    </motion.div>
  );
}

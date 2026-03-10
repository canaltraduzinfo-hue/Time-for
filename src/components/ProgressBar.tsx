import { motion } from "motion/react";

interface ProgressBarProps {
  percent: number;
}

export default function ProgressBar({ percent }: ProgressBarProps) {
  return (
    <div className="w-full h-2 bg-blue-950/50 rounded-full overflow-hidden border border-blue-400/10">
      <motion.div 
        className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full relative"
        initial={{ width: "0%" }}
        animate={{ width: `${percent}%` }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
      >
        {/* Efeito de brilho na ponta da barra */}
        <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/30 blur-[2px]" />
      </motion.div>
    </div>
  );
}

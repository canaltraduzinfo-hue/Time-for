import { motion } from "motion/react";
import { useState, useMemo, useEffect } from "react";
import { Mic, Square, Type, CheckCircle2, ArrowLeft } from "lucide-react";
import reflectionsData from "../data/reflections.json";
import { chronosAssistant } from "../services/assistant";

interface ReflectionSessionProps {
  onBack: () => void;
  // Preparado para integração futura com banco de dados e sistema de recompensas
  onSaveReflection: (data: { type: "text" | "audio"; content: string; question: string }) => void;
}

export default function ReflectionSession({ onBack, onSaveReflection }: ReflectionSessionProps) {
  // Estados da sessão
  const [responseMode, setResponseMode] = useState<"text" | "audio">("text");
  const [textResponse, setTextResponse] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [dailyQuestion, setDailyQuestion] = useState("");
  const [assistantFeedback, setAssistantFeedback] = useState("");

  // Pergunta do dia (simulada, futuramente virá de uma API/banco de dados)
  useEffect(() => {
    // Pega uma pergunta aleatória do arquivo JSON
    const randomIndex = Math.floor(Math.random() * reflectionsData.length);
    setDailyQuestion(reflectionsData[randomIndex].question);
  }, []);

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

  // Manipulador para iniciar/parar gravação de áudio
  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  // Manipulador para finalizar a reflexão
  const handleComplete = () => {
    // Validação básica
    if (responseMode === "text" && !textResponse.trim()) return;
    
    const content = responseMode === "text" ? textResponse : "audio_file_placeholder.wav";

    // Salvar dados (simulação)
    onSaveReflection({
      type: responseMode,
      content,
      question: dailyQuestion
    });

    // Analisa a reflexão com o assistente
    if (responseMode === "text") {
      setAssistantFeedback(chronosAssistant.processReflection(content));
    } else {
      setAssistantFeedback("Thank you for sharing your voice. Every reflection deepens your connection to yourself.");
    }

    // Mostrar tela de recompensa/conclusão
    setIsCompleted(true);
  };

  // Verifica se o botão de completar deve estar ativo
  const canComplete = responseMode === "text" ? textResponse.trim().length > 0 : !isRecording;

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
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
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
            Reflection Completed
          </h2>
          <p className="text-blue-200/60 text-sm font-light tracking-wide mb-6">
            You are one step further on your journey.
            <br />
            <span className="text-blue-400/80 text-xs mt-2 block">
              +10 Evolution Points (Coming soon)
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
      <div className="relative z-10 flex flex-col flex-1 w-full max-w-md mx-auto px-6 pt-6 pb-12">
        
        {/* Topo: Título */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-light tracking-wide text-white mb-2">
            Daily Reflection
          </h1>
          <p className="text-blue-200/60 text-sm font-light tracking-wide">
            Take a moment to reflect.
          </p>
        </div>

        {/* Card da Pergunta */}
        <motion.div 
          className="relative p-8 rounded-3xl bg-blue-950/30 border border-blue-400/20 shadow-[0_0_30px_rgba(30,58,138,0.2)] mb-8 backdrop-blur-sm"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-1 bg-blue-400/30 rounded-full" />
          <h2 className="text-xl md:text-2xl font-medium text-blue-50 text-center leading-relaxed tracking-wide">
            "{dailyQuestion}"
          </h2>
        </motion.div>

        {/* Alternador de Modo de Resposta */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setResponseMode("text")}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all duration-300 ${
              responseMode === "text" 
                ? "bg-blue-500/20 text-blue-100 border border-blue-400/30" 
                : "text-blue-200/50 hover:text-blue-200"
            }`}
          >
            <Type size={16} /> Text
          </button>
          <button
            onClick={() => setResponseMode("audio")}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all duration-300 ${
              responseMode === "audio" 
                ? "bg-blue-500/20 text-blue-100 border border-blue-400/30" 
                : "text-blue-200/50 hover:text-blue-200"
            }`}
          >
            <Mic size={16} /> Audio
          </button>
        </div>

        {/* Área de Resposta */}
        <motion.div 
          className="flex-1 flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          key={responseMode}
          transition={{ duration: 0.3 }}
        >
          {responseMode === "text" ? (
            <textarea
              value={textResponse}
              onChange={(e) => setTextResponse(e.target.value)}
              placeholder="Write your thoughts..."
              className="flex-1 w-full bg-blue-950/20 border border-blue-400/10 rounded-2xl p-5 text-blue-50 placeholder:text-blue-200/30 focus:outline-none focus:border-blue-400/40 focus:bg-blue-950/40 transition-all resize-none"
            />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center bg-blue-950/20 border border-blue-400/10 rounded-2xl p-5">
              
              {/* Animação de Ondas Sonoras (visível apenas gravando) */}
              <div className="h-24 flex items-center justify-center gap-1 mb-8">
                {isRecording ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-2 bg-blue-400/80 rounded-full"
                      animate={{ height: ["20%", "100%", "20%"] }}
                      transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        delay: i * 0.1,
                        ease: "easeInOut",
                      }}
                    />
                  ))
                ) : (
                  <div className="w-full h-1 bg-blue-400/20 rounded-full" />
                )}
              </div>

              {/* Botão de Gravação */}
              <button
                onClick={toggleRecording}
                className={`flex flex-col items-center gap-4 transition-all duration-300 ${
                  isRecording ? "text-red-400" : "text-blue-300"
                }`}
              >
                <div className={`p-5 rounded-full border transition-all duration-300 ${
                  isRecording 
                    ? "bg-red-500/10 border-red-400/30 shadow-[0_0_20px_rgba(248,113,113,0.2)]" 
                    : "bg-blue-500/10 border-blue-400/30 hover:bg-blue-500/20"
                }`}>
                  {isRecording ? <Square size={32} fill="currentColor" /> : <Mic size={32} />}
                </div>
                <span className="text-sm font-medium tracking-wide">
                  {isRecording ? "Stop recording" : "Record your reflection"}
                </span>
              </button>
            </div>
          )}
        </motion.div>

        {/* Botão Finalizar */}
        <div className="mt-8">
          <button
            onClick={handleComplete}
            disabled={!canComplete}
            className={`w-full relative py-4 rounded-full transition-all duration-300 overflow-hidden group ${
              canComplete 
                ? "bg-blue-500/10 hover:bg-blue-500/20 border border-blue-400/30 cursor-pointer" 
                : "bg-slate-800/30 border border-slate-700/30 text-slate-500 cursor-not-allowed"
            }`}
          >
            {canComplete && (
              <div className="absolute inset-0 bg-blue-400/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            )}
            <span className={`relative font-medium tracking-wide ${canComplete ? "text-blue-100" : ""}`}>
              Complete Reflection
            </span>
          </button>
        </div>

      </div>
    </motion.div>
  );
}

import React, { useState } from 'react';
import { Lock, AlertCircle, KeyRound, ArrowRight, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

interface AccessScreenProps {
  onAccessGranted: () => void;
}

export default function AccessScreen({ onAccessGranted }: AccessScreenProps) {
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const VALID_CODES = [
    'CP7-PRO-WIN-84KQ',
    'CP7-PRO-WIN-95RX',
    'CP7-PRO-WIN-31ML'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanCode = code
      .trim()
      .replace(/\s+/g, '') // Remove all whitespaces
      .replace(/[\u2010-\u2015\u2212]/g, '-') // Replace unicode dashes/hyphens with a standard hyphen
      .replace(/[^A-Za-z0-9-]/g, '') // Strip hidden characters, zero-width space, quotes etc.
      .toUpperCase();

    if (!cleanCode) {
      setError('Por favor, ingresa un código de acceso.');
      return;
    }

    setIsLoading(true);

    // Simulate a brief high-tech validation delay for feedback
    setTimeout(() => {
      if (VALID_CODES.includes(cleanCode)) {
        try {
          localStorage.setItem('capcut_pro_access_granted', 'true');
        } catch (err) {
          console.error('Failed to save access session', err);
        }
        onAccessGranted();
      } else {
        setError('Código incorrecto. Verifica e intenta nuevamente.');
        setIsLoading(false);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-4 relative overflow-hidden font-sans select-none">
      {/* Immersive background glowing mesh/dots */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[200px] h-[200px] rounded-full bg-blue-500/5 blur-[80px] pointer-events-none" />
      
      <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none" />

      {/* Access Card Component */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-md bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-2xl relative z-10"
      >
        {/* Subtle top decoration badge */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-zinc-950 border border-zinc-800 text-[10px] font-mono tracking-widest text-[#00f0ff] uppercase px-3.5 py-0.5 rounded-full font-bold">
          SISTEMA PROTEGIDO
        </div>

        {/* Lock Head Area */}
        <div className="flex flex-col items-center text-center mt-2 mb-6">
          <motion.div 
            animate={error ? { x: [0, -6, 6, -6, 6, 0] } : {}}
            transition={{ duration: 0.4 }}
            className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 transition-colors duration-300 ${
              error 
                ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                : 'bg-cyan-500/10 text-[#00f0ff] border border-cyan-500/20'
            }`}
          >
            <Lock className="w-6 h-6" />
          </motion.div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Acceso privado
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-xs">
            Ingresa tu código de acceso para continuar.
          </p>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div className="space-y-2">
            <label htmlFor="access-code" className="text-[10px] font-bold font-sans text-zinc-400 tracking-wider uppercase block">
              Código de Licencia Académica
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-500">
                <KeyRound className="w-4 h-4" />
              </span>
              <input
                id="access-code"
                type="text"
                placeholder="CP7-PRO-WIN-XXXX"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (error) setError(null);
                }}
                disabled={isLoading}
                autoComplete="off"
                className={`w-full pl-10 pr-4 py-3 rounded-xl border bg-zinc-950 text-white font-mono text-sm tracking-wider uppercase placeholder-zinc-700 focus:outline-none transition-all duration-200 ${
                  error 
                    ? 'border-red-500/40 focus:border-red-500 bg-red-950/5' 
                    : 'border-zinc-800 focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20'
                }`}
              />
            </div>
          </div>

          {/* Feedback error container */}
          <div className="min-h-[20px]">
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-2 text-xs text-red-400 font-medium"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
                <span>{error}</span>
              </motion.div>
            )}
          </div>

          {/* Authenticate Submit Button */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold bg-[#00f0ff] hover:bg-cyan-400 text-zinc-950 font-sans transition-colors duration-200 cursor-pointer disabled:bg-zinc-805 disabled:text-zinc-500 disabled:cursor-not-allowed spin-container border border-cyan-500/20"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4.5 w-4.5 text-zinc-950" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Validando credenciales...</span>
              </span>
            ) : (
              <>
                <span>Ingresar</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </motion.button>
        </form>

        {/* Security Footer Notice */}
        <div className="mt-6 pt-5 border-t border-zinc-800/60 text-center">
          <p className="text-[10px] sm:text-xs text-zinc-500 flex items-center justify-center gap-1.5 leading-relaxed">
            <ShieldAlert className="w-3.5 h-3.5 text-zinc-650" />
            Acceso exclusivo para alumnos con licencia de CapCut Pro Academic.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

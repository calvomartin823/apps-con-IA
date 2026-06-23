import React from 'react';
import { Download, PlayCircle, ShieldCheck, Cpu, ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  onScrollToSection: (id: string) => void;
  onOpenDownloadWizard: () => void;
}

export default function Header({ onScrollToSection, onOpenDownloadWizard }: HeaderProps) {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 bg-zinc-950 text-sans">
      
      {/* Decorative Grid and Ambient Lights */}
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-cyan-500/10 blur-[110px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[100px] bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Release Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 font-medium tracking-wide mb-6"
        >
          <span className="flex h-2 w-2 rounded-full bg-[#00f0ff] glow-cyan-strong" />
          <span>Versión Educativa 2026 Homologada</span>
        </motion.div>

        {/* Main Title Section */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter text-white font-sans uppercase mb-1"
        >
          CAPCUT <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-400 to-[#00f0ff] drop-shadow-sm">PRO</span>
        </motion.h1>

        {/* Glowing visual line underneath the title */}
        <motion.div 
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "200px", opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="h-1 bg-gradient-to-r from-transparent via-[#00f0ff] to-transparent mx-auto rounded mb-8"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-2xl mx-auto text-lg sm:text-xl text-zinc-400 font-medium leading-relaxed mb-10"
        >
          Accede a la herramienta, mira los pasos y empieza a usarla correctamente.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
        >
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenDownloadWizard}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white text-zinc-950 font-extrabold rounded-xl transition-all duration-200 cursor-pointer shadow-lg hover:shadow-[#00f0ff]/20 hover:bg-[#00f0ff] hover:text-zinc-950"
          >
            <Download className="w-5 h-5 stroke-[2.5]" />
            Descargar archivo
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onScrollToSection('tutoriales')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-zinc-900 text-white font-bold rounded-xl border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800 transition-all duration-200 cursor-pointer"
          >
            <PlayCircle className="w-5 h-5 text-zinc-400" />
            Ver tutoriales
          </motion.button>
        </motion.div>

        {/* Key Features Quick Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-16 border-t border-zinc-900 max-w-4xl mx-auto mt-16 text-left"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-[#00f0ff]">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Full Recursos</h4>
              <p className="text-xs text-zinc-500 mt-0.5">Acceso sin restrícciones y efectos premium listos.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-[#00f0ff]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">100% Libre de Riesgos</h4>
              <p className="text-xs text-zinc-500 mt-0.5">Probado por docentes para sistemas Windows modernos.</p>
            </div>
          </div>

          <div className="hidden sm:flex items-start gap-3">
            <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-emerald-400">
              <span className="font-mono font-bold text-xs">WA</span>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Soporte Inmediato</h4>
              <p className="text-xs text-zinc-500 mt-0.5">Canal de grupo para resolver tus dudas de inmediato.</p>
            </div>
          </div>
        </motion.div>

        {/* Anchor Hint */}
        <div className="hidden md:flex justify-center mt-12">
          <motion.button
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            onClick={() => onScrollToSection('archivo')}
            className="p-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowDown className="w-4 h-4" />
          </motion.button>
        </div>

      </div>
    </section>
  );
}

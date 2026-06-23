import React from 'react';
import { Sparkles, Download, HelpCircle, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  onScrollToSection: (id: string) => void;
}

export default function Navbar({ onScrollToSection }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-zinc-900 bg-zinc-950/70 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2">
            <motion.div 
              className="flex items-center justify-center w-9 h-9 rounded-lg bg-zinc-900 border border-cyan-500/30 text-neon-cyan"
              whileHover={{ rotate: 15, scale: 1.05 }}
            >
              <Sparkles className="w-5 h-5 text-[#00f0ff]" />
            </motion.div>
            <span className="font-mono text-lg font-black tracking-widest text-white">
              CAPCUT<span className="text-[#00f0ff] font-sans font-extrabold text-xs ml-1 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/30">PRO</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-zinc-400">
            <button 
              onClick={() => onScrollToSection('archivo')} 
              className="hover:text-white hover:text-neon-cyan transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Herramienta
            </button>
            <button 
              onClick={() => onScrollToSection('tutoriales')} 
              className="hover:text-white hover:text-neon-cyan transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              Videotutoriales
            </button>
            <button 
              onClick={() => onScrollToSection('soporte')} 
              className="hover:text-white hover:text-neon-cyan transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              Soporte
            </button>
          </nav>

          {/* Action Call for header */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-zinc-900/80 px-3 py-1.5 rounded-full border border-zinc-800 text-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span className="text-zinc-300 font-medium select-none">Proyecto Académico</span>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}

import React from 'react';
import { ArrowUp, Award, BookOpen, GraduationCap } from 'lucide-react';

interface FooterProps {
  onScrollToTop: () => void;
}

export default function Footer({ onScrollToTop }: FooterProps) {
  return (
    <footer className="w-full border-t border-zinc-900 bg-zinc-950 py-10 text-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Brand/Signature */}
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-5 h-5 text-cyan-400" />
            <span className="text-zinc-400 text-sm font-semibold select-none">
              CAPCUT PRO — <span className="text-zinc-200">Proyecto académico.</span>
            </span>
          </div>

          {/* Academic disclaimer details */}
          <div className="text-center sm:text-right text-[11px] text-zinc-600 max-w-sm leading-relaxed">
            Este software y sus recursos educativos están diseñados con fines estrictamente didácticos e instructivos. Derechos intelectuales reservados a sus respectivos autores.
          </div>

          {/* Back to top dynamic button */}
          <button
            onClick={onScrollToTop}
            className="group flex items-center justify-center p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all duration-200 cursor-pointer"
            title="Volver arriba"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
          
        </div>

        <div className="mt-8 pt-8 border-t border-zinc-900 text-center text-[10px] text-zinc-700 font-mono">
          © {new Date().getFullYear()} Plataforma Pedagógica e Instructiva. Diseñado con alta fidelidad responsive para equipos móviles y de escritorio.
        </div>
      </div>
    </footer>
  );
}

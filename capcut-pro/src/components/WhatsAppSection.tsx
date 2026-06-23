import React, { useState } from 'react';
import { PlatformSettings } from '../types';
import { MessageSquare, Users, ShieldAlert, Sparkles, Send, CheckCircle, Smartphone, AlertCircle, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WhatsAppSectionProps {
  settings: PlatformSettings;
}

export default function WhatsAppSection({ settings }: WhatsAppSectionProps) {
  const [showInvitationModal, setShowInvitationModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  
  const handleOpenInvitation = () => {
    setShowInvitationModal(true);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(settings.whatsappUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleJoinDirect = () => {
    window.open(settings.whatsappUrl, '_blank', 'noreferrer,noopener');
    setShowInvitationModal(false);
  };

  return (
    <section id="soporte" className="py-20 bg-zinc-950 border-t border-zinc-900 relative text-sans overflow-hidden">
      
      {/* Decorative Green Glow Spheres */}
      <div className="absolute -bottom-20 right-1/4 w-[350px] h-[350px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[200px] h-[200px] rounded-full bg-cyan-500/5 blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Card Body */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 sm:p-10 text-center hover:border-emerald-500/20 transition-all duration-300"
        >
          {/* Neon green trace top */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-500" />
          
          <div className="max-w-2xl mx-auto space-y-6">
            
            {/* Top Bubble */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/20 text-xs text-emerald-400 font-semibold mx-auto">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Canal de Soporte Activo</span>
            </div>

            {/* Title Section */}
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white uppercase">
              Grupo de soporte
            </h2>

            {/* Subtext description */}
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Únete al grupo privado para recibir soporte, avisos y actualizaciones.
            </p>

            {/* Interactive WhatsApp Button */}
            <div className="pt-4 pb-2">
              <motion.a
                href={settings.whatsappUrl || 'https://chat.whatsapp.com/KpU8gcLNvjN9UDRTThDatD?s=cl&p=a&mlu=4'}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-emerald-500 text-zinc-950 font-black shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 cursor-pointer text-sm tracking-wide transition-all"
              >
                {/* Embedded dynamic custom icon */}
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.843.002-2.627-1.017-5.097-2.872-6.953C16.51 1.954 14.04 1.94 11.411 1.94 5.975 1.94 1.554 6.36 1.551 11.782c0 1.726.452 3.414 1.31 4.9l-.396 1.443 1.48-.388.001-.001m12.504-7.075c-.32-.16-1.89-.933-2.185-1.04-.294-.11-.508-.16-.721.16-.214.32-.828 1.04-1.014 1.253-.186.213-.372.24-.692.08-.32-.16-1.35-.497-2.57-1.588-.95-.848-1.59-1.895-1.777-2.214-.188-.32-.02-.493.14-.652.144-.144.32-.373.48-.56.16-.188.214-.32.32-.534.106-.213.053-.4-.027-.56-.08-.16-.721-1.734-.987-2.378-.26-.624-.523-.54-.721-.55-.186-.01-.399-.01-.612-.01-.214 0-.56.08-.854.4-.294.32-1.123 1.1-1.123 2.682 0 1.581 1.149 3.111 1.31 3.324.16.213 2.26 3.45 5.476 4.837.765.33 1.362.528 1.83.677.769.244 1.468.21 2.02.128.615-.092 1.89-.773 2.157-1.48.267-.707.267-1.314.187-1.443-.08-.13-.294-.21-.614-.37z"/>
                </svg>
                Unirme al Grupo de WhatsApp
              </motion.a>
            </div>

            {/* Group Members Mini Avatars */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-zinc-900 text-left text-xs text-zinc-500">
              <div className="flex -space-x-2.5 overflow-hidden">
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-zinc-950" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Alumna 1" referrerPolicy="no-referrer" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-zinc-950" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Alumno 2" referrerPolicy="no-referrer" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-zinc-950" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="Alumna 3" referrerPolicy="no-referrer" />
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-zinc-800 ring-2 ring-zinc-950 text-[10px] font-bold text-emerald-400">
                  +4K
                </div>
              </div>
              <div>
                <p className="text-zinc-300 font-bold">Comunidad de Estudiantes de Edición</p>
                <p className="text-[11px] text-zinc-500 mt-0.5 mt-[2px]">¡Comparte trucos, soluciona errores de forma inmediata y descarga efectos especiales!</p>
              </div>
            </div>

          </div>

        </motion.div>

      </div>

      {/* WhatsApp Rules & Protocol Confirmation Modal */}
      <AnimatePresence>
        {showInvitationModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md overflow-hidden border border-zinc-800 rounded-2xl bg-zinc-950 text-left shadow-2xl"
            >
              
              {/* Modal Header */}
              <div className="p-5 border-b border-zinc-900 bg-zinc-900/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest">Protocolo de Comunidad</span>
                </div>
                <button 
                  onClick={() => setShowInvitationModal(false)}
                  className="text-zinc-500 hover:text-white font-mono text-xs bg-zinc-900 border border-zinc-800 px-2 py-1 rounded"
                >
                  Regresar
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-5">
                
                <div>
                  <h3 className="text-lg font-bold text-white">Únete a la familia CAPCUT PRO</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Para asegurar que el grupo conserve un enfoque académico de excelencia, te solicitamos encarecidamente cumplir las siguientes premisas:
                  </p>
                </div>

                {/* Rules List */}
                <div className="space-y-3">
                  
                  <div className="flex gap-2.5 items-start text-xs text-zinc-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-zinc-200">Enfoque Académico Exclusivo</strong>
                      <p className="text-zinc-500 text-[11px] mt-0.5">El grupo es estrictamente para resolver dudas sobre CapCut Pro, descompresión del archivo y técnicas de edición.</p>
                    </div>
                  </div>

                  <div className="flex gap-2.5 items-start text-xs text-zinc-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-zinc-200">Trato Amable e Integro</strong>
                      <p className="text-zinc-500 text-[11px] mt-0.5">Respeta las dudas de tus compañeros. Los docentes y moderadores sancionarán el lenguaje inapropiado.</p>
                    </div>
                  </div>

                  <div className="flex gap-2.5 items-start text-xs text-zinc-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-zinc-200">Prohibido el SPAM o Publicidad</strong>
                      <p className="text-zinc-500 text-[11px] mt-0.5">Dile NO a las cadenas, ventas o enlaces externos sospechosos del grupo.</p>
                    </div>
                  </div>

                </div>

                {/* Alert warning */}
                <div className="p-3.5 rounded-lg bg-zinc-900/40 border border-zinc-800 text-xs text-zinc-400 flex gap-2">
                  <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>
                    Al hacer clic en continuar, saldrás de este entorno para abrir la invitación en un cliente de WhatsApp o en tu teléfono celular.
                  </span>
                </div>

                {/* Dialog Actions buttons */}
                <div className="pt-4 border-t border-zinc-900 flex items-center justify-between">
                  <button
                    onClick={handleCopyLink}
                    className="px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-300 transition-colors flex items-center gap-1.5 font-semibold"
                  >
                    {copiedLink ? 'Copiado ✓' : 'Copiar invitación'}
                  </button>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowInvitationModal(false)}
                      className="px-4 py-2 rounded-lg bg-zinc-900 text-xs text-zinc-400 hover:text-white"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={handleJoinDirect}
                      className="px-5 py-2 rounded-lg bg-emerald-500 text-zinc-950 font-bold text-xs hover:bg-emerald-400 flex items-center gap-1.5 transition-colors shadow-md shadow-emerald-500/10"
                    >
                      Continuar al Grupo
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}

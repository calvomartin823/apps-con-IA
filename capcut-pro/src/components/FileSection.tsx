import React, { useState } from 'react';
import { PlatformSettings } from '../types';
import { FileArchive, CheckCircle2, Download, AlertTriangle, Monitor, Star, Key, FileQuestion, HelpCircle, HardDrive, ArrowRight, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FileSectionProps {
  settings: PlatformSettings;
  showDownloadWizard: boolean;
  onCloseDownloadWizard: () => void;
  onOpenDownloadWizard: () => void;
}

export default function FileSection({ settings, showDownloadWizard, onCloseDownloadWizard, onOpenDownloadWizard }: FileSectionProps) {
  const [downloadStep, setDownloadStep] = useState<'server' | 'preparing' | 'progress' | 'complete'>('server');
  const [selectedServer, setSelectedServer] = useState<'MediaFire' | 'Mega' | 'Google Drive' | 'Servidor Principal'>('Servidor Principal');
  const [countdown, setCountdown] = useState(3);
  const [progress, setProgress] = useState(0);
  const [downloadSpeed, setDownloadSpeed] = useState('0 MB/s');

  // Spark countdown
  const startPreparing = (serverName: typeof selectedServer) => {
    setSelectedServer(serverName);
    setDownloadStep('preparing');
    setCountdown(3);
    
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          startStreaming();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Spark streaming download simulate
  const startStreaming = () => {
    setDownloadStep('progress');
    setProgress(0);
    const speeds = ['48.5 MB/s', '52.1 MB/s', '60.3 MB/s', '45.8 MB/s', '55.2 MB/s'];
    
    const interval = setInterval(() => {
      setProgress(prev => {
        const randSpeed = speeds[Math.floor(Math.random() * speeds.length)];
        setDownloadSpeed(randSpeed);
        
        if (prev >= 100) {
          clearInterval(interval);
          setDownloadStep('complete');
          
          // Trigger the actual download opening
          window.open(settings.downloadUrl, '_blank', 'noreferrer,noopener');
          return 100;
        }
        return prev + Math.floor(Math.random() * 10) + 5;
      });
    }, 150);
  };

  const handleResetWizard = () => {
    setDownloadStep('server');
    setProgress(0);
  };

  return (
    <section id="archivo" className="py-20 bg-zinc-950 border-t border-zinc-900 relative text-sans">
      <div className="absolute top-10 right-10 w-[300px] h-[300px] rounded-full bg-cyan-500/5 blur-[90px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Title */}
        <div className="text-center mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-bold font-mono tracking-widest text-[#00f0ff] uppercase bg-cyan-950/40 px-3 py-1 rounded border border-cyan-500/20 mb-3"
          >
            DESCARGA OFICIAL
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            Archivo de la herramienta
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 mt-3 max-w-xl mx-auto text-sm sm:text-base leading-relaxed"
          >
            Descarga el archivo comprimido, descomprímelo en tu computadora y sigue los pasos explicados en los videos.
          </motion.p>
        </div>

        {/* Core Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8 hover:border-cyan-500/20 transition-all duration-300 glow-cyan"
        >
          {/* Neon side strip */}
          <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-b from-[#00f0ff] to-cyan-700" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-8 pl-2">
            
            {/* Download info columns */}
            <div className="flex items-center gap-5 text-left w-full md:w-auto">
              <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-cyan-950/70 border border-cyan-500/30 text-neon-cyan shrink-0">
                <FileArchive className="w-9 h-9 text-[#00f0ff]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">Archivo CAPCUT PRO</h3>
                
                {/* Badges row */}
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  <span className="flex items-center gap-1 text-[11px] font-bold text-zinc-300 bg-zinc-800 px-2 py-0.5 rounded border border-zinc-700">
                    <Monitor className="w-3.5 h-3.5 text-cyan-400" />
                    Compatible con Windows
                  </span>
                  <span className="text-[11px] font-bold text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-900/30">
                    Verificado Seguro
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400">
                    Capacidad: ~114 MB
                  </span>
                </div>
              </div>
            </div>

            {/* Down button */}
            <div className="w-full md:w-auto shrink-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenDownloadWizard}
                className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-[#00f0ff] text-zinc-950 font-black rounded-xl transition-all duration-200 cursor-pointer text-sm shadow-md shadow-cyan-500/20 hover:bg-cyan-400"
              >
                <Download className="w-4 h-4 stroke-[2.5]" />
                Descargar archivo
              </motion.button>
            </div>

          </div>

          {/* Quick Technical Specs table inside */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-zinc-800 text-left text-xs text-zinc-400">
            <div>
              <p className="text-zinc-500 font-bold uppercase tracking-wider text-[9px]">Última Actualización</p>
              <p className="text-zinc-200 font-semibold mt-0.5 font-mono">Junio 2026</p>
            </div>
            <div>
              <p className="text-zinc-500 font-bold uppercase tracking-wider text-[9px]">Formato</p>
              <p className="text-zinc-200 font-semibold mt-0.5 font-mono">ZIP (Comprimido)</p>
            </div>
            <div>
              <p className="text-zinc-500 font-bold uppercase tracking-wider text-[9px]">Requisitos Mínimos</p>
              <p className="text-zinc-200 font-semibold mt-0.5">Windows 10 / 11</p>
            </div>
            <div>
              <p className="text-zinc-500 font-bold uppercase tracking-wider text-[9px]">Contraseña de Extracción</p>
              <p className="text-emerald-400 font-black mt-0.5 font-mono flex items-center gap-1">
                <Key className="w-3.5 h-3.5 text-emerald-400" />
                123
              </p>
            </div>
          </div>

        </motion.div>

        {/* Quick Unzipping Instructions Guideline */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left text-xs">
          <div className="p-4 rounded-xl border border-zinc-900 bg-zinc-900/20">
            <h4 className="font-bold text-white mb-1 flex items-center gap-1.5">
              <span className="flex items-center justify-center w-4 h-4 rounded-full bg-zinc-800 text-[10px] text-zinc-400 font-mono">1</span>
              Extrae correctamente
            </h4>
            <p className="text-zinc-500">Haz clic derecho en el archivo comprimido y selecciona "Extraer en carpeta en tu computadora". Ingresa la contraseña visible arriba.</p>
          </div>
          <div className="p-4 rounded-xl border border-zinc-900 bg-zinc-900/20">
            <h4 className="font-bold text-white mb-1 flex items-center gap-1.5">
              <span className="flex items-center justify-center w-4 h-4 rounded-full bg-zinc-800 text-[10px] text-zinc-400 font-mono">2</span>
              Atento a los videos
            </h4>
            <p className="text-zinc-500">Antes de abrir la aplicación herramienta, mira detalladamente la sección de videotutoriales más abajo para una guía perfecta.</p>
          </div>
        </div>

      </div>

      {/* Interactive Download Wizard Modal */}
      <AnimatePresence>
        {showDownloadWizard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md overflow-hidden border border-zinc-800 rounded-2xl bg-zinc-950 text-left shadow-2xl"
            >
              {/* Header */}
              <div className="p-5 border-b border-zinc-900 bg-zinc-900/20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <HardDrive className="w-5 h-5 text-neon-cyan" />
                  <span className="font-mono text-xs font-bold text-zinc-400 uppercase tracking-widest">Servidor de Descarga</span>
                </div>
                <button 
                  onClick={onCloseDownloadWizard} 
                  className="text-zinc-400 hover:text-white text-xs font-mono px-2 py-1 rounded bg-zinc-900 border border-zinc-800 hover:border-zinc-700"
                >
                  Regresar
                </button>
              </div>

              {/* Wizard Dynamic Blocks */}
              <div className="p-6">
                
                {/* STEP 1: SELECT SERVER */}
                {downloadStep === 'server' && (
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-white">Elige tu ruta de servidor</h3>
                      <p className="text-xs text-zinc-400 mt-1">Elegimos servidores externos seguros y rápidos para optimizar tus descargas académicas.</p>
                    </div>

                    <div className="space-y-2.5">
                      {/* Server button 1 */}
                      <button
                        onClick={() => startPreparing('Servidor Principal')}
                        className="w-full p-3.5 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:border-cyan-500/40 text-left transition-all duration-200 group flex items-center justify-between"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                            <span className="font-bold text-sm text-zinc-200">Servidor Principal Activo</span>
                          </div>
                          <span className="text-[10px] text-emerald-400 uppercase font-bold font-mono">Recomendado</span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-[#00f0ff] group-hover:translate-x-1 transition-all" />
                      </button>

                      {/* Server button 2 */}
                      <button
                        onClick={() => startPreparing('MediaFire')}
                        className="w-full p-3.5 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:border-cyan-500/40 text-left transition-all duration-200 group flex items-center justify-between"
                      >
                        <div>
                          <span className="font-bold text-sm text-zinc-200">MediaFire Especial</span>
                          <p className="text-[10px] text-zinc-500 mt-0.5">Enlace directo sin acortadores molestos</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-[#00f0ff] group-hover:translate-x-1 transition-all" />
                      </button>

                      {/* Server button 3 */}
                      <button
                        onClick={() => startPreparing('Mega')}
                        className="w-full p-3.5 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:border-cyan-500/40 text-left transition-all duration-200 group flex items-center justify-between"
                      >
                        <div>
                          <span className="font-bold text-sm text-zinc-200">MEGA Cloud Storage</span>
                          <p className="text-[10px] text-zinc-500 mt-0.5">Velocidad simétrica cifrada</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-[#00f0ff] group-hover:translate-x-1 transition-all" />
                      </button>
                    </div>

                    <div className="flex gap-2 p-3 rounded-lg bg-zinc-900/30 text-[11px] text-zinc-400">
                      <Star className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>Una vez concluida la simulación de seguridad, la plataforma te redirigirá a tu enlace privado para descargar.</span>
                    </div>
                  </div>
                )}

                {/* STEP 2: PREPARING (Security countdown) */}
                {downloadStep === 'preparing' && (
                  <div className="py-8 text-center space-y-6">
                    <div className="relative inline-flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full border border-cyan-500/10 animate-ping absolute" />
                      <div className="w-16 h-16 rounded-full border border-[#00f0ff] flex items-center justify-center text-3xl font-mono font-black text-neon-cyan bg-zinc-900 glow-cyan">
                        {countdown}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="text-base font-bold text-zinc-100">Verificando integridad del archivo</h4>
                      <p className="text-xs text-zinc-500 font-mono">Conectando con {selectedServer}...</p>
                    </div>
                  </div>
                )}

                {/* STEP 3: PROGRESS */}
                {downloadStep === 'progress' && (
                  <div className="py-6 space-y-5">
                    <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1">
                        <Loader2 className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
                        Descargando...
                      </span>
                      <span>{downloadSpeed}</span>
                    </div>

                    {/* Outer Progress Bar */}
                    <div className="w-full h-2.5 rounded-full bg-zinc-900 overflow-hidden border border-zinc-800">
                      <motion.div 
                        className="h-full bg-gradient-to-r from-cyan-500 to-[#00f0ff] rounded-full"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-500">Archivo: <strong className="text-zinc-300 font-semibold font-mono">capcut_pro.zip</strong></span>
                      <span className="font-mono font-bold text-neon-cyan">{progress}%</span>
                    </div>
                  </div>
                )}

                {/* STEP 4: COMPLETE */}
                {downloadStep === 'complete' && (
                  <div className="space-y-5 py-2">
                    <div className="flex flex-col items-center text-center space-y-3">
                      <div className="w-12 h-12 rounded-full bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center text-emerald-400">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white">¡Descarga Iniciada!</h4>
                        <p className="text-xs text-emerald-400 mt-1">El archivo se ha abierto en una ventana externa.</p>
                      </div>
                    </div>

                    {/* Unzip checklist */}
                    <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/60 text-xs text-zinc-300 space-y-3">
                      <p className="font-bold text-white border-b border-zinc-800 pb-2">Próximos pasos obligatorios:</p>
                      
                      <div className="flex gap-2.5 items-start">
                        <span className="w-5 h-5 rounded-md bg-zinc-800 border border-zinc-700 text-[11px] font-bold text-neon-cyan flex items-center justify-center shrink-0">1</span>
                        <div>
                          <p className="font-semibold text-zinc-200">Ubica el archivo ZIP</p>
                          <p className="text-zinc-500 text-[11px]">Búscalo en tu carpeta de descargas del navegador.</p>
                        </div>
                      </div>

                      <div className="flex gap-2.5 items-start">
                        <span className="w-5 h-5 rounded-md bg-zinc-800 border border-zinc-700 text-[11px] font-bold text-neon-cyan flex items-center justify-center shrink-0">2</span>
                        <div>
                          <p className="font-semibold text-zinc-200 flex items-center gap-1">
                            Ingresa la clave de descompresión:
                            <span className="bg-zinc-800 text-neon-cyan font-mono font-black text-xs px-1.5 py-0.5 rounded border border-cyan-500/20">123</span>
                          </p>
                          <p className="text-zinc-500 text-[11px]">Usa WinRAR o 7-Zip para extraer todo el contenido.</p>
                        </div>
                      </div>

                      <div className="flex gap-2.5 items-start">
                        <span className="w-5 h-5 rounded-md bg-zinc-800 border border-zinc-700 text-[11px] font-bold text-neon-cyan flex items-center justify-center shrink-0">3</span>
                        <div>
                          <p className="font-semibold text-zinc-200">Mira el Video 2</p>
                          <p className="text-zinc-500 text-[11px]">Si no estás seguro de cómo ejecutar la herramienta sin límites.</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={handleResetWizard}
                        className="px-4 py-2 rounded-lg bg-zinc-900 text-xs text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                      >
                        Instalar otra vez
                      </button>
                      <button
                        onClick={onCloseDownloadWizard}
                        className="px-4 py-2 rounded-lg bg-[#00f0ff] text-zinc-950 text-xs font-bold hover:bg-cyan-400 transition-colors"
                      >
                        Entendido
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}

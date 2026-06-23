import React, { useState } from 'react';
import { PlatformSettings } from '../types';
import { 
  Settings, Link, Check, RotateCcw, Video, Download, MessageSquare, 
  AlertCircle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminPanelProps {
  settings: PlatformSettings;
  onSave: (newSettings: PlatformSettings) => void;
  onReset: () => void;
}

export default function AdminPanel({ settings, onSave, onReset }: AdminPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showSavedToast, setShowSavedToast] = useState(false);
  const [formState, setFormState] = useState<PlatformSettings>({ ...settings });

  // Sync state with incoming props
  React.useEffect(() => {
    setFormState({ ...settings });
  }, [settings]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleVideoMetaChange = (id: 'v1' | 'v2' | 'v3', field: 'title' | 'description' | 'videoUrl', value: string) => {
    setFormState(prev => {
      const updatedVideos = prev.videos.map(vid => {
        if (vid.id === id) {
          return { ...vid, [field]: value };
        }
        return vid;
      });
      return { ...prev, videos: updatedVideos };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formState);
    setShowSavedToast(true);
    setTimeout(() => {
      setShowSavedToast(false);
    }, 2500);
  };

  const handleResetClick = () => {
    if (window.confirm('¿Estás seguro de que deseas restablecer los valores predeterminados de la plataforma? Todos los títulos y enlaces de Drive se reajustarán.')) {
      onReset();
    }
  };

  return (
    <div className="z-40 text-sans">
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          id="toggle-admin-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-2 px-4 py-3 rounded-full font-semibold transition-all duration-300 shadow-xl border ${
            isOpen 
              ? 'bg-red-500/15 text-red-400 border-red-500/30' 
              : 'bg-zinc-900/90 text-neon-cyan border-cyan-500/30 hover:border-cyan-400/60 glow-cyan'
          }`}
        >
          <Settings className={`w-5 h-5 ${isOpen ? 'animate-spin' : ''}`} />
          <span>{isOpen ? 'Cerrar Ajustes' : 'Ajustar Enlaces y Títulos'}</span>
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-xl overflow-hidden border border-zinc-800 rounded-2xl bg-zinc-950 shadow-2xl flex flex-col max-h-[85vh]"
            >
              {/* Header */}
              <div className="p-5 border-b border-zinc-900 bg-zinc-900/20 shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-cyan-500/10 text-[#00f0ff]">
                      <Settings className="w-5 h-5 text-[#00f0ff]" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white tracking-tight font-sans">Ajustes de la Plataforma Academic</h2>
                      <p className="text-xs text-zinc-400 mt-0.5 font-sans">Controla las direcciones generales y títulos del material educativo.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Scrollable */}
              <form onSubmit={handleSubmit} className="p-5 space-y-5 overflow-y-auto flex-grow text-left">
                
                {/* Links */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-zinc-900 font-sans">
                    <Link className="w-3.5 h-3.5 text-cyan-400" /> Direcciones de Enlace
                  </h3>

                  <div className="space-y-3.5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5 font-sans">
                        <Download className="w-3.5 h-3.5 text-cyan-400" />
                        URL de Carpeta de Google Drive (Descargar Archivo)
                      </label>
                      <input
                        type="url"
                        name="downloadUrl"
                        value={formState.downloadUrl}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-zinc-800 bg-zinc-900 text-xs text-zinc-100 focus:outline-none focus:border-cyan-500 font-sans"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5 font-sans">
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                        Enlace de Grupo Académico o Chat de Soporte WhatsApp
                      </label>
                      <input
                        type="url"
                        name="whatsappUrl"
                        value={formState.whatsappUrl}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-zinc-800 bg-zinc-900 text-xs text-zinc-100 focus:outline-none focus:border-emerald-500 font-sans"
                      />
                    </div>
                  </div>
                </div>

                {/* Video Info Titles Customizer */}
                <div className="space-y-4 pt-2 border-t border-zinc-900">
                  <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-zinc-900 font-sans">
                    <Video className="w-3.5 h-3.5 text-cyan-400" /> Personalizar Videotutoriales de Google Drive
                  </h3>

                  <div className="space-y-4">
                    {formState.videos.map((vid, idx) => (
                      <div key={vid.id} className="p-3.5 rounded-lg border border-zinc-900 bg-zinc-900/20 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase font-mono tracking-wider text-cyan-400 font-bold">
                            Vídeo {idx + 1} ({vid.id.toUpperCase()})
                          </span>
                        </div>

                        <div className="space-y-2">
                          <div className="space-y-1">
                            <span className="text-[10px] text-zinc-500 font-bold uppercase font-sans">Título</span>
                            <input
                              type="text"
                              value={vid.title}
                              placeholder="Título del videotutorial"
                              onChange={(e) => handleVideoMetaChange(vid.id, 'title', e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded border border-zinc-800 bg-zinc-900 text-xs text-white focus:border-cyan-500 focus:outline-none font-sans"
                              required
                            />
                          </div>

                          <div className="space-y-1">
                            <span className="text-[10px] text-zinc-500 font-bold uppercase font-sans">Descripción</span>
                            <input
                              type="text"
                              value={vid.description}
                              placeholder="Descripción de los contenidos"
                              onChange={(e) => handleVideoMetaChange(vid.id, 'description', e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded border border-zinc-800 bg-zinc-900 text-xs text-zinc-300 focus:border-cyan-500 focus:outline-none font-sans"
                              required
                            />
                          </div>

                          <div className="space-y-1">
                            <span className="text-[10px] text-zinc-500 font-bold uppercase font-sans">Enlace de Compartir Google Drive</span>
                            <input
                              type="url"
                              value={vid.videoUrl}
                              placeholder="https://drive.google.com/file/d/.../view"
                              onChange={(e) => handleVideoMetaChange(vid.id, 'videoUrl', e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded border border-zinc-800 bg-zinc-900 text-xs text-zinc-300 focus:border-cyan-500 focus:outline-none font-sans"
                              required
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick note on Drive urls */}
                <div className="flex gap-2 p-3 rounded-lg bg-cyan-950/20 border border-cyan-800/10 text-[11px] text-cyan-200">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span className="font-sans">
                    <strong>Sugerencia:</strong> Puedes ingresar cualquier tipo de enlace para compartir desde tu Google Drive. El sistema se encargará de adaptarlo automáticamente al formato iframe de vista previa (`/preview`) de forma transparente.
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-zinc-900 shrink-0">
                  <button
                    type="button"
                    onClick={handleResetClick}
                    className="flex items-center gap-1 py-1.5 text-xs text-zinc-500 hover:text-white transition-colors font-sans"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Restablecer valores predeterminados
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="px-3.5 py-1.5 text-xs font-bold text-zinc-400 bg-zinc-900 rounded-md hover:text-white font-sans"
                    >
                      Cerrar
                    </button>
                    <button
                      type="submit"
                      className="flex items-center gap-1.5 px-4.5 py-1.5 text-xs font-bold bg-[#00f0ff] text-zinc-950 rounded-md hover:bg-cyan-400 transition-colors font-sans"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Guardar Cambios
                    </button>
                  </div>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Save Notify */}
      <AnimatePresence>
        {showSavedToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-zinc-900 border border-emerald-500/30 text-emerald-400 text-xs shadow-2xl font-sans"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span className="font-semibold">¡Información de la plataforma actualizada correctamente!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

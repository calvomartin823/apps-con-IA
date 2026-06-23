import React from 'react';
import { PlatformSettings } from '../types';
import { Clock, ShieldCheck, Film, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

interface VideosSectionProps {
  settings: PlatformSettings;
}

// Helper to convert standard Google Drive Links to preview links suitable for iFrames
function getGoogleDriveEmbedUrl(url: string): string {
  if (!url) return '';
  const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (match && match[1]) {
    return `https://drive.google.com/file/d/${match[1]}/preview`;
  }
  return url;
}

export default function VideosSection({ settings }: VideosSectionProps) {
  const activeVideos = settings.videos && settings.videos.length === 3 
    ? settings.videos 
    : [
        {
          id: 'v1' as const,
          title: 'Dónde encontrar y descargar el archivo',
          description: 'Te mostramos cómo acceder correctamente al archivo de la herramienta en Google Drive.',
          videoUrl: 'https://drive.google.com/file/d/1KDnVyWrmUND95-kM_lokXv2omKiLT0UP/view?usp=drive_link',
        },
        {
          id: 'v2' as const,
          title: 'Cómo descomprimir y ejecutar',
          description: 'Aprende a extraer la carpeta y abrir la aplicación de forma segura paso a paso.',
          videoUrl: 'https://drive.google.com/file/d/1GvctFMEAMvhX-9WQ-yy74PeU4WKpL2c3/view?usp=drive_link',
        },
        {
          id: 'v3' as const,
          title: 'Cómo descargar y usar sin límites',
          description: 'Explicación completa para usar y configurar los recursos académicos correctamente.',
          videoUrl: 'https://drive.google.com/file/d/1t8W-4MVqqQMSc-8XqUUgub0UO9kB--We/view?usp=drive_link',
        }
      ];

  return (
    <section id="tutoriales" className="py-20 bg-zinc-950 border-t border-zinc-900 relative">
      {/* Decorative background ambient lighting */}
      <div className="absolute top-1/4 right-5 w-[280px] h-[280px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-bold font-mono tracking-widest text-[#00f0ff] uppercase bg-cyan-950/40 px-3 py-1 rounded border border-cyan-500/20 mb-3">
            TUTORIALES EN VIVO
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Videotutoriales de Instalación
          </h2>
          <p className="text-zinc-400 mt-2.5 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Sigue estos pasos detallados para instalar tu herramienta educativa sin complicaciones. Reproducción directa en alta calidad.
          </p>
        </div>

        {/* Video Cards Grid with integrated Google Drive iFrame Player */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {activeVideos.map((video, index) => {
            const embedUrl = getGoogleDriveEmbedUrl(video.videoUrl);

            return (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group flex flex-col h-full rounded-xl border border-zinc-900 bg-zinc-900/10 hover:bg-zinc-900/20 hover:border-zinc-800 transition-all duration-300 overflow-hidden relative"
              >
                
                {/* Embedded Google Drive iFrame Player Container */}
                <div className="relative aspect-video w-full overflow-hidden bg-black border-b border-zinc-900">
                  {embedUrl ? (
                    <iframe
                      src={embedUrl}
                      className="w-full h-full bg-zinc-950"
                      allow="autoplay; encrypted-media"
                      allowFullScreen
                      title={video.title}
                    />
                  ) : (
                    <div className="w-full h-full bg-zinc-950 flex flex-col items-center justify-center p-4 text-center">
                      <Film className="w-8 h-8 text-zinc-700 animate-pulse mb-2" />
                      <span className="text-zinc-500 text-xs">Cargando visualizador oficial...</span>
                    </div>
                  )}

                  <div className="absolute top-2.5 left-2.5 pointer-events-none z-10">
                    <span className="font-mono text-[10px] font-bold text-neon-cyan bg-zinc-950/90 px-2 py-0.5 rounded border border-cyan-500/30">
                      PASO 0{index + 1}
                    </span>
                  </div>
                </div>

                {/* Card description values */}
                <div className="p-5 flex flex-col flex-grow text-left">
                  <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-zinc-600" /> REPRODUCTOR OFICIAL DE GOOGLE DRIVE
                  </span>

                  <h3 className="text-base font-bold text-white tracking-tight group-hover:text-[#00f0ff] transition-colors">
                    {video.title}
                  </h3>

                  <p className="text-zinc-400 text-xs sm:text-sm mt-2 flex-grow leading-relaxed">
                    {video.description}
                  </p>

                  {/* Informational external link utility */}
                  <div className="mt-4 pt-3.5 border-t border-zinc-900 flex items-center justify-between">
                    <span className="text-[10px] text-zinc-500 font-mono">
                      Drive ID: <span className="text-zinc-400">{video.videoUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)?.[1]?.substring(0, 8) || 'v-id'}...</span>
                    </span>
                    
                    <a
                      href={video.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-neon-cyan hover:underline flex items-center gap-1 font-bold"
                    >
                      Ver en Drive
                      <ExternalLink className="w-3 h-3 text-[#00f0ff]" />
                    </a>
                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Security instructions bar */}
        <div className="mt-14 max-w-2xl mx-auto p-4 rounded-xl border border-zinc-900 bg-zinc-900/10 flex gap-3 text-left">
          <ShieldCheck className="w-5 h-5 text-[#00f0ff] shrink-0 mt-0.5" />
          <div className="text-xs text-zinc-400 leading-relaxed">
            <span className="font-bold text-zinc-300">Garantía Académica:</span> Estos tutoriales están integrados directamente mediante el reproductor nativo de Google Drive para evitar anuncios, ventanas emergentes peligrosas y descargas de adware, garantizando un entorno académico seguro para todos los estudiantes.
          </div>
        </div>

      </div>
    </section>
  );
}

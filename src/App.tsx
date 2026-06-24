import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';
import FileSection from './components/FileSection';
import VideosSection from './components/VideosSection';
import WhatsAppSection from './components/WhatsAppSection';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import AccessScreen from './components/AccessScreen';
import { PlatformSettings } from './types';

// Default configuration settings for first-time visits with requested Google Drive video links
const DEFAULT_SETTINGS: PlatformSettings = {
  downloadUrl: 'https://drive.google.com/drive/folders/1V8WSsrKGfGAbHcgJTIpYD4Htgwh4Fn5z?usp=sharing',
  whatsappUrl: 'https://chat.whatsapp.com/KpU8gcLNvjN9UDRTThDatD?s=cl&p=a&mlu=4',
  videos: [
    {
      id: 'v1',
      title: 'Dónde encontrar y descargar el archivo',
      description: 'Te mostramos cómo acceder correctamente al archivo de la herramienta en Google Drive.',
      videoUrl: 'https://drive.google.com/file/d/1KDnVyWrmUND95-kM_lokXv2omKiLT0UP/view?usp=drive_link',
    },
    {
      id: 'v2',
      title: 'Cómo descomprimir y ejecutar',
      description: 'Aprende a extraer la carpeta y abrir la aplicación de forma segura paso a paso.',
      videoUrl: 'https://drive.google.com/file/d/1GvctFMEAMvhX-9WQ-yy74PeU4WKpL2c3/view?usp=drive_link',
    },
    {
      id: 'v3',
      title: 'Cómo descargar y usar sin límites',
      description: 'Explicación completa para usar y configurar los recursos académicos correctamente.',
      videoUrl: 'https://drive.google.com/file/d/1t8W-4MVqqQMSc-8XqUUgub0UO9kB--We/view?usp=drive_link',
    },
  ],
};

export default function App() {
  const [settings, setSettings] = useState<PlatformSettings>(() => {
    try {
      const saved = localStorage.getItem('capcut_pro_settings_v4');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Ensure defaults are merged
        const merged = { ...DEFAULT_SETTINGS, ...parsed };
        
        // Force update if the old mega link was saved
        if (merged.downloadUrl === 'https://mega.nz/file/capcut_pro_windows_academic_bundle') {
          merged.downloadUrl = DEFAULT_SETTINGS.downloadUrl;
        }

        // Force update the WhatsApp link to the new official group link
        if (merged.whatsappUrl !== 'https://chat.whatsapp.com/KpU8gcLNvjN9UDRTThDatD?s=cl&p=a&mlu=4') {
          merged.whatsappUrl = 'https://chat.whatsapp.com/KpU8gcLNvjN9UDRTThDatD?s=cl&p=a&mlu=4';
        }

        // Migrate videos length or structure to the new Google Drive URLs
        if (!merged.videos || merged.videos.length !== 3 || merged.videos[0].videoUrl.includes('gtv-videos-bucket') || merged.videos[0].videoUrl.includes('blob:')) {
          merged.videos = [...DEFAULT_SETTINGS.videos];
        }

        return merged;
      }
    } catch (e) {
      console.warn('Could not read settings from localStorage, using defaults.', e);
    }
    return { ...DEFAULT_SETTINGS };
  });

  const [showDownloadWizard, setShowDownloadWizard] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [hasAccess, setHasAccess] = useState<boolean>(() => {
    try {
      return localStorage.getItem('capcut_pro_access_granted') === 'true';
    } catch {
      return false;
    }
  });

  // Check URL query parameters on load to determine if administrative customization mode is open
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(window.location.search);
      if (searchParams.get('admin') === 'true' || searchParams.get('mode') === 'admin') {
        setIsAdmin(true);
      }
    }
  }, []);

  // Sync settings metadata changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('capcut_pro_settings_v4', JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings to localStorage:', e);
    }
  }, [settings]);

  // Smooth scroll helper
  const handleScrollToSection = (id: string) => {
    const targetElement = document.getElementById(id);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Customizer actions
  const handleSaveSettings = (newSettings: PlatformSettings) => {
    setSettings(newSettings);
  };

  const handleResetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
  };

  const handleOpenDownloadWizard = () => {
    setShowDownloadWizard(true);
    handleScrollToSection('archivo');
  };

  const handleCloseDownloadWizard = () => {
    setShowDownloadWizard(false);
  };

  // If there is no authenticated access, display the lock screen gating mechanism
  if (!hasAccess) {
    return <AccessScreen onAccessGranted={() => setHasAccess(true)} />;
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans antialiased selection:bg-[#00f0ff]/30 selection:text-white">
      
      {/* Top sticky Navigation Header */}
      <Navbar onScrollToSection={handleScrollToSection} />

      {/* Main Educational platform components */}
      <main>
        
        {/* Hero Segment */}
        <Header 
          onScrollToSection={handleScrollToSection} 
          onOpenDownloadWizard={handleOpenDownloadWizard} 
        />

        {/* Section 2: Download Folder Files */}
        <FileSection 
          settings={settings}
          showDownloadWizard={showDownloadWizard}
          onCloseDownloadWizard={handleCloseDownloadWizard}
          onOpenDownloadWizard={handleOpenDownloadWizard}
        />

        {/* Section 3: Educational Video Collection */}
        <VideosSection settings={settings} />

        {/* Section 4: WhatsApp Support Area */}
        <WhatsAppSection settings={settings} />

      </main>

      {/* Section 5: Academic Footer */}
      <Footer onScrollToTop={handleScrollToTop} />

      {/* Interactive Floating Link Customizer panel only visible when ?admin=true is specified in URL */}
      {isAdmin && (
        <AdminPanel 
          settings={settings}
          onSave={handleSaveSettings}
          onReset={handleResetSettings}
        />
      )}

    </div>
  );
}

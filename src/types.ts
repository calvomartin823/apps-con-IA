export interface VideoConfig {
  id: 'v1' | 'v2' | 'v3';
  title: string;
  description: string;
  videoUrl: string; // Google Drive share/view/preview URL
}

export interface PlatformSettings {
  downloadUrl: string;
  whatsappUrl: string;
  videos: VideoConfig[];
}

export interface VideoTutorial {
  id: string;
  title: string;
  description: string;
  urlKey: keyof Omit<PlatformSettings, 'downloadUrl' | 'whatsappUrl' | 'videos'>;
  defaultEmbed: string;
  duration: string;
}

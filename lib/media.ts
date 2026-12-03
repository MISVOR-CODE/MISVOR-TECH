// One place for every picture and video on the site.
// Swap a path here and the whole site follows. Files live in /public.

export const media = {
  // HERO BACKGROUND VIDEOS
  // The home hero plays these in order with a crossfade. Every other page loops one clip
  // quietly behind its title, chosen in pageVideos below.
  // Example: ["/videos/v1.mp4", "/videos/v2.mp4"]
  // Tips: muted H.264 MP4, 1280 to 1920 px wide, under 6 MB each, no audio track needed.
  heroVideos: ["/videos/v3.mp4", "/videos/v4.mp4", "/videos/v5.mp4", "/videos/v6.mp4", "/videos/v7.mp4", "/videos/v8.mp4", "/videos/v9.mp4"] as string[],

  // Stills shown while a clip loads, and for visitors who prefer reduced motion. Each clip uses the
  // still named after it (/videos/v7.mp4 uses /images/posters/v7.jpg). This path is the fallback
  // for a hero with no clip. Set it to null to turn stills off.
  heroPoster: "/images/hero-poster.jpg" as string | null,

  // How visible the video is behind the headline (0 to 1). The scrim keeps text readable.
  heroVideoOpacity: 0.62,

  // Seconds each clip plays on the home hero before the crossfade to the next one.
  heroClipSeconds: 6,

  // Site logo (transparent PNG, emblem and wordmark). Swap the file to change it everywhere.
  logo: "/icons/misvor-logo-v2.png", // new file name on purpose: the site caches images for weeks by address
  logoAlt: "MISVOR",

  newsFallback: "/images/placeholders/news.svg",
  founder: "/images/team/elad.jpg"
} as const;

// WHICH CLIP GOES BEHIND WHICH PAGE
// Static pages use their own name. Solution and industry pages use the key from lib/content.ts.
// Change a clip here and that page follows. A page that is not listed uses the first home clip.
export const pageVideos: Record<string, string> = {
  // Pages
  about: "/videos/v9.mp4", // dashboards and a world map, the global company
  industries: "/videos/v3.mp4", // calm dashboards, every sector at a glance
  solutions: "/videos/v8.mp4", // the tunnel of data, work flowing through automation
  contact: "/videos/v7.mp4", // a teal network, connection
  founder: "/videos/v4.mp4", // code on screen, the person who builds it
  pricing: "/videos/v6.mp4", // bars and a rising line, figures
  blog: "/videos/v5.mp4", // live signals, the news feed
  faqs: "/videos/v3.mp4",
  legal: "/videos/v3.mp4", // quiet and formal

  // Solutions
  aiAgents: "/videos/v7.mp4",
  workflowAutomation: "/videos/v8.mp4",
  appsWebsites: "/videos/v4.mp4", // code on screen
  systemsMaintenance: "/videos/v3.mp4", // calm monitoring dashboards
  documentIntelligence: "/videos/v9.mp4",
  dataAnalytics: "/videos/v5.mp4",
  cloudDevops: "/videos/v3.mp4",
  securityCompliance: "/videos/v4.mp4",

  // Industries
  finance: "/videos/v6.mp4",
  healthcare: "/videos/v7.mp4",
  logistics: "/videos/v8.mp4",
  retail: "/videos/v9.mp4",
  media: "/videos/v5.mp4",
  education: "/videos/v4.mp4",
  manufacturing: "/videos/v3.mp4",
  professional: "/videos/v9.mp4"
};

/** The clip list for one page's hero. */
export function pageVideo(key: string): string[] {
  const clip = pageVideos[key];
  return clip ? [clip] : media.heroVideos.slice(0, 1);
}

/** The loading still that belongs to a clip. */
export function posterFor(clip: string): string {
  return clip.replace("/videos/", "/images/posters/").replace(/\.[a-z0-9]+$/i, ".jpg");
}

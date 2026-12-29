export type ProjectPlatform = "android" | "linux" | "web";
export type PlatformFilter = "all" | ProjectPlatform;

export interface ProjectSummaryItem {
  slug: string;
  platform: ProjectPlatform;
  title: string;
  summary: string;
  tag?: string;
  link?: string;
  publishedAt: string;
  icon?: string;
  mutedTag: boolean;
}

export const PROJECT_ICON_MAP: Record<string, string> = {
  "fake-hunter": "/images/projects/fake-hunter.png",
  curalis: "/images/projects/curalis.png",
  evir: "/images/projects/evir.png",
  "ebru-studio": "/images/projects/ebru-studio.png",
  nucleus: "/images/projects/nucleus.png",
  satsort: "/images/projects/satsort.png",
  triviaquiz: "/images/projects/triviaquiz.png",
  notesassistant: "/images/projects/notesassistant.png",
  astroyorum: "/images/projects/astroyorum.png",
  optidoc: "/images/projects/optidoc.png",
  valutarate: "/images/projects/valutarate.png",
};

export const PROJECT_PLATFORM_MAP: Record<string, ProjectPlatform> = {
  "fake-hunter": "android",
  curalis: "android",
  evir: "web",
  "ebru-studio": "web",
  valutarate: "android",
  optidoc: "android",
  astroyorum: "android",
  triviaquiz: "android",
  satsort: "linux",
  nucleus: "linux",
  notesassistant: "android",
};

export const PROJECT_ORDER = [
  "evir",
  "fake-hunter",
  "curalis",
  "ebru-studio",
  "valutarate",
  "optidoc",
  "astroyorum",
  "triviaquiz",
  "satsort",
  "nucleus",
  "notesassistant",
];

const MUTED_STATUS_SLUGS = new Set(["nucleus", "notesassistant"]);

export function isMutedStatusSlug(slug: string): boolean {
  return MUTED_STATUS_SLUGS.has(slug);
}

export function getProjectPlatform(slug: string): ProjectPlatform {
  return PROJECT_PLATFORM_MAP[slug] ?? "android";
}

export function getEvirSpotlightProps(locale: string) {
  return {
    featured: true,
    eyebrow: locale === "tr" ? "ÖNE ÇIKAN · WEB" : "SPOTLIGHT · WEB",
    highlights:
      locale === "tr"
        ? ["Cihaz İçi İşleme", "Reklamsız · Çevrimdışı", "Kırp · Dönüştür · Meta"]
        : ["On-Device Processing", "Ad-Free · Offline", "Crop · Convert · Meta"],
  };
}

export function sortRawProjects<
  T extends { slug: string; metadata: { publishedAt: string } },
>(projects: T[]): T[] {
  return [...projects].sort((a, b) => {
    const idxA = PROJECT_ORDER.indexOf(a.slug);
    const idxB = PROJECT_ORDER.indexOf(b.slug);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return (
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime()
    );
  });
}

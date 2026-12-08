import rawPages from "./pages.json";

export interface SidebarLink {
  href: string;
  label: string;
  icon?: string;
}

export interface PagePreviewData {
  title: string;
  description: string;
  image: string | null;
  pageType: "mob" | "biome" | "structure" | "item" | "block";
}

export interface WikiPageData {
  route: string;
  title: string;
  h1: string;
  mainHtml: string;
  fullBleedInfobox: boolean;
  sidebarLinks: SidebarLink[] | null;
  preview: PagePreviewData;
}

export const WIKI_PAGES = rawPages as Record<string, WikiPageData>;

export const DEFAULT_SIDEBAR_LINKS: SidebarLink[] = [
  { href: "/mobs", label: "Mobs", icon: "/assets/images/spawn_eggs/fancy_chicken.svg" },
  { href: "/biomes", label: "Biomes", icon: "/assets/images/biomes/rosewood_grove.svg" },
  { href: "/structures", label: "Structures", icon: "/assets/images/structures/small_stable.svg" },
  { href: "/items", label: "Items", icon: "/assets/images/items/bestiary.svg" },
  { href: "/blocks", label: "Blocks", icon: "/assets/images/blocks/extractor.svg" },
];

export function normalizeRoute(pathname: string): string {
  const cleaned = pathname.replace(/\.html$/i, "").replace(/\/+$/, "") || "/";
  return cleaned === "/index" ? "/" : cleaned;
}

export function getPageByPath(pathname: string): WikiPageData | null {
  const key = normalizeRoute(pathname);
  return WIKI_PAGES[key] ?? null;
}

export function getCurrentSeason(): "christmas" | "winter" | "spring" | null {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  if ((month === 12 && day >= 24) || (month === 1 && day <= 8)) return "christmas";
  if ((month === 12 && day <= 23) || (month === 1 && day >= 9) || month === 2) return "winter";
  if (month >= 3 && month <= 5) return "spring";
  return null;
}

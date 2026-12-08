import type { ComponentType } from "react";
import { normalizeRoute } from "../data/pages";

export interface MdxMeta {
  title?: string;
  description?: string;
  fullBleedInfobox?: boolean;
}

interface MdxModule {
  default: ComponentType<{ components?: Record<string, ComponentType<any>> }>;
  meta?: MdxMeta;
}

const modules = import.meta.glob<MdxModule>("../content/**/*.mdx", {
  eager: true,
});

const mdxMap = new Map<string, MdxModule>();
for (const [filePath, mod] of Object.entries(modules)) {
  const route = normalizeRoute(
    "/" + filePath.replace(/^\.\.\/content\//, "").replace(/\.mdx$/, "")
  );
  mdxMap.set(route, mod);
}

export function getMdxPage(pathname: string): MdxModule | null {
  return mdxMap.get(normalizeRoute(pathname)) ?? null;
}

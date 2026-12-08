/// <reference types="vite/client" />

declare module "*.mdx" {
  import type { ComponentType } from "react";
  export interface MdxMeta {
    title?: string;
    description?: string;
    fullBleedInfobox?: boolean;
  }
  export const meta: MdxMeta | undefined;
  const MDXContent: ComponentType<{ components?: Record<string, ComponentType<any>> }>;
  export default MDXContent;
}

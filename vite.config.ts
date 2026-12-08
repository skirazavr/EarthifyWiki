import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import { VitePWA } from "vite-plugin-pwa";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, resolve } from "node:path";

const SITE_URL = process.env.VITE_SITE_URL || "https://wiki.earthify.icu";

function escapeAttr(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function earthifySeoPrerender() {
  return {
    name: "earthify-seo-prerender",
    closeBundle() {
      const distDir = resolve(__dirname, "dist");
      const distIndex = resolve(distDir, "index.html");
      const pagesJsonPath = resolve(__dirname, "src/data/pages.json");
      if (!existsSync(distIndex) || !existsSync(pagesJsonPath)) return;

      const template = readFileSync(distIndex, "utf8");
      const pages = JSON.parse(readFileSync(pagesJsonPath, "utf8")) as Record<
        string,
        {
          route: string;
          title: string;
          h1: string;
          preview: {
            title: string;
            description: string;
            image: string | null;
            pageType: string;
          };
        }
      >;

      const today = new Date().toISOString().slice(0, 10);
      const sitemapUrls: string[] = [];

      function buildHtml(
        title: string,
        description: string,
        route: string,
        imagePath: string | null,
        isNotFound = false
      ): string {
        const canonical = `${SITE_URL}${route === "/" ? "/" : route}`;
        const ogImage = `${SITE_URL}${imagePath || "/assets/images/title-logo.png"}`;
        const isLargeImage = Boolean(
          imagePath && imagePath.includes("/biomes/") && imagePath.endsWith(".png")
        );

        const jsonLd = JSON.stringify({
          "@context": "https://schema.org",
          "@type": route === "/" ? "WebSite" : "Article",
          name: title,
          headline: title,
          description,
          url: canonical,
          image: ogImage,
          publisher: {
            "@type": "Organization",
            name: "Earthify Wiki",
          },
        });

        const seoTags = [
          `<meta name="description" content="${escapeAttr(description)}"/>`,
          isNotFound
            ? `<meta name="robots" content="noindex, nofollow"/>`
            : `<link rel="canonical" href="${escapeAttr(canonical)}"/>`,
          `<meta property="og:type" content="${route === "/" ? "website" : "article"}"/>`,
          `<meta property="og:site_name" content="Earthify Wiki"/>`,
          `<meta property="og:title" content="${escapeAttr(title)}"/>`,
          `<meta property="og:description" content="${escapeAttr(description)}"/>`,
          `<meta property="og:image" content="${escapeAttr(ogImage)}"/>`,
          `<meta property="og:url" content="${escapeAttr(canonical)}"/>`,
          `<meta name="twitter:card" content="${isLargeImage ? "summary_large_image" : "summary"}"/>`,
          `<meta name="twitter:title" content="${escapeAttr(title)}"/>`,
          `<meta name="twitter:description" content="${escapeAttr(description)}"/>`,
          `<meta name="twitter:image" content="${escapeAttr(ogImage)}"/>`,
          !isNotFound
            ? `<script type="application/ld+json">${jsonLd}</script>`
            : "",
        ]
          .filter(Boolean)
          .join("\n    ");

        return template
          .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(title)}</title>`)
          .replace("</head>", `    ${seoTags}\n</head>`);
      }

      for (const page of Object.values(pages)) {
        const desc =
          page.preview?.description ||
          "Earthify is a Minecraft mod adding new mobs, biomes, structures, blocks, and items.";
        const html = buildHtml(
          page.title,
          desc,
          page.route,
          page.preview?.image ?? null,
          false
        );

        if (page.route === "/") {
          writeFileSync(distIndex, html, "utf8");
        } else {
          const outFile = resolve(distDir, page.route.slice(1), "index.html");
          mkdirSync(dirname(outFile), { recursive: true });
          writeFileSync(outFile, html, "utf8");
        }

        const priority =
          page.route === "/"
            ? "1.0"
            : page.route.split("/").length === 2
              ? "0.8"
              : "0.7";
        sitemapUrls.push(
          `  <url>\n    <loc>${escapeAttr(`${SITE_URL}${page.route === "/" ? "/" : page.route}`)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`
        );
      }

      // 404 SPA fallback with noindex
      const notFoundHtml = buildHtml(
        "404 - Earthify Wiki",
        "Page not found on Earthify Wiki.",
        "/404",
        "/assets/images/title-logo.png",
        true
      );
      writeFileSync(resolve(distDir, "404.html"), notFoundHtml, "utf8");

      // sitemap.xml
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join("\n")}\n</urlset>\n`;
      writeFileSync(resolve(distDir, "sitemap.xml"), sitemap, "utf8");

      // robots.txt
      const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
      writeFileSync(resolve(distDir, "robots.txt"), robots, "utf8");

      // Ensure fallback copy exists if root wasn't in pages.json
      if (!existsSync(resolve(distDir, "404.html"))) {
        copyFileSync(distIndex, resolve(distDir, "404.html"));
      }
    },
  };
}

export default defineConfig({
  plugins: [
    { enforce: "pre", ...mdx() },
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["assets/images/favicon.png"],
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,woff2}"],
        globIgnores: ["**/versions/*.jar"],
        navigateFallback: "/index.html",
        navigateFallbackDenylist: [/\.(jar|zip|png|jpg|jpeg|webp|svg|woff2)$/i],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
      },
      manifest: {
        name: "Earthify Wiki",
        short_name: "Earthify Wiki",
        description: "Official wiki for the Earthify Minecraft mod",
        theme_color: "#11763b",
        background_color: "#0b1015",
        display: "standalone",
        start_url: "/",
        scope: "/",
        icons: [
          {
            src: "/assets/images/favicon.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/assets/images/title-logo.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
    earthifySeoPrerender(),
  ],
  base: "/",
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("src/data/pages.json")) return "wiki-data";
          if (
            id.includes("node_modules/react") ||
            id.includes("node_modules/react-dom") ||
            id.includes("node_modules/react-router")
          ) {
            return "react-vendor";
          }
          if (
            id.includes("node_modules/motion") ||
            id.includes("node_modules/framer-motion")
          ) {
            return "motion-vendor";
          }
          if (
            id.includes("node_modules/prismjs") ||
            id.includes("node_modules/fuse.js") ||
            id.includes("node_modules/sonner") ||
            id.includes("node_modules/lenis")
          ) {
            return "utils-vendor";
          }
        },
      },
    },
  },
});

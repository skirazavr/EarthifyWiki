import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Toaster } from "sonner";
import Lenis from "lenis";
import { BackToTop } from "./components/BackToTop";
import { CategoryGridPage } from "./components/CategoryGridPage";
import { Dock } from "./components/Dock";
import { Header } from "./components/Header";
import { HoverPreview } from "./components/HoverPreview";
import { MDX_WIKI_COMPONENTS } from "./components/mdx/WikiBlocks";
import { NotFoundPage } from "./components/NotFoundPage";
import { SnowCanvas } from "./components/SnowCanvas";
import { WikiPage } from "./components/WikiPage";
import { getCurrentSeason } from "./data/pages";
import { useLanguage } from "./i18n/LanguageContext";
import { getMdxPage } from "./mdx/registry";

const FILTERABLE_CATEGORIES = new Set(["/mobs", "/items"]);

export function App() {
  const location = useLocation();
  const { getLocalizedPage, lang } = useLanguage();
  const mdxMod = getMdxPage(location.pathname);
  const page = getLocalizedPage(location.pathname);

  useEffect(() => {
    const season = getCurrentSeason();
    if (season) {
      document.documentElement.classList.add(season);
      document.body.classList.add(season);
    }
  }, []);

  useEffect(() => {
    if (mdxMod?.meta?.title) {
      document.title = mdxMod.meta.title;
    }
  }, [mdxMod]);

  // Lenis macOS-like inertial smooth scroll (respects reduced-motion)
  useEffect(() => {
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const MdxComponent = mdxMod?.default;

  return (
    <MotionConfig reducedMotion="user">
      <SnowCanvas />
      <Header />
      <div className="wrapper">
        {(page || MdxComponent) && (
          <Dock links={page?.sidebarLinks ?? null} />
        )}
        <AnimatePresence mode="wait">
          {MdxComponent ? (
            <motion.main
              key={`mdx:${location.pathname}`}
              className={`main${mdxMod?.meta?.fullBleedInfobox ? " full-bleed-infobox" : ""}`}
              initial={{ opacity: 0, y: 10, scale: 0.992 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.995 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <MdxComponent components={MDX_WIKI_COMPONENTS} />
            </motion.main>
          ) : page && FILTERABLE_CATEGORIES.has(page.route) ? (
            <CategoryGridPage key={`${page.route}:${lang}`} page={page} />
          ) : page ? (
            <WikiPage key={`${page.route}:${lang}`} page={page} />
          ) : (
            <NotFoundPage key="404" />
          )}
        </AnimatePresence>
      </div>
      <HoverPreview />
      <BackToTop />
      <Toaster
        position="top-right"
        offset={{ top: 74, right: 20 }}
        toastOptions={{
          className: "earthify-toast",
          duration: 2400,
        }}
      />
    </MotionConfig>
  );
}

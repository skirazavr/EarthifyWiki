import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { type PagePreviewData } from "../data/pages";
import { useLanguage } from "../i18n/LanguageContext";

const PREVIEW_SPRING = {
  type: "spring" as const,
  stiffness: 460,
  damping: 34,
  mass: 0.65,
};

export function HoverPreview() {
  const { getLocalizedPage } = useLanguage();
  const [data, setData] = useState<PagePreviewData | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const activeElRef = useRef<HTMLElement | null>(null);
  const lastCoordsRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const location = useLocation();

  useEffect(() => {
    setData(null);
    activeElRef.current = null;
  }, [location.pathname]);

  useEffect(() => {
    function positionPreview(pageX: number, pageY: number) {
      const el = previewRef.current;
      if (!el) return;
      const gap = 20;
      const rect = el.getBoundingClientRect();
      const viewportLeft = window.scrollX;
      const viewportRight = window.scrollX + window.innerWidth;
      const viewportBottom = window.scrollY + window.innerHeight;

      const spaceRight = viewportRight - pageX;
      const spaceLeft = pageX - viewportLeft;

      let x: number;
      if (spaceRight >= rect.width + gap) {
        x = pageX + gap;
      } else if (spaceLeft >= rect.width + gap) {
        x = pageX - rect.width - gap;
      } else {
        x = Math.max(viewportLeft + gap, viewportRight - rect.width - gap);
      }

      let y = pageY + gap;
      if (y + rect.height > viewportBottom - gap) {
        y = pageY - rect.height - gap;
      }
      if (y < window.scrollY + gap) {
        y = window.scrollY + gap;
      }

      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
    }

    function onMouseOver(e: MouseEvent) {
      if (window.innerWidth <= 900) return;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        ".card, .main a"
      );
      if (!target || target === activeElRef.current) return;
      if (target.classList.contains("broken-link")) return;

      const rawHref = target.dataset.href || target.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("http://") ||
        rawHref.startsWith("https://") ||
        rawHref.endsWith(".jar")
      ) {
        return;
      }

      try {
        const u = new URL(rawHref, window.location.origin);
        if (u.origin !== window.location.origin) return;
        const page = getLocalizedPage(u.pathname);
        if (
          !page ||
          page.route === "/" ||
          page.route === "/versions" ||
          page.route === "/addons" ||
          page.route === "/license"
        ) {
          return;
        }
        activeElRef.current = target;
        lastCoordsRef.current = { x: e.pageX, y: e.pageY };
        setData(page.preview);
        requestAnimationFrame(() => positionPreview(e.pageX, e.pageY));
      } catch {
        // ignore invalid URLs
      }
    }

    function onMouseMove(e: MouseEvent) {
      if (!activeElRef.current) return;
      lastCoordsRef.current = { x: e.pageX, y: e.pageY };
      positionPreview(e.pageX, e.pageY);
    }

    function onMouseOut(e: MouseEvent) {
      if (!activeElRef.current) return;
      const related = e.relatedTarget as Node | null;
      if (related && activeElRef.current.contains(related)) return;
      activeElRef.current = null;
      setData(null);
    }

    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseout", onMouseOut);
    return () => {
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, [getLocalizedPage]);

  return createPortal(
    <AnimatePresence>
      {data && (
        <motion.div
          ref={previewRef}
          className="wiki-preview"
          initial={{ opacity: 0, y: 8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 4, scale: 0.97 }}
          transition={PREVIEW_SPRING}
          style={{
            display: "block",
            left: `${lastCoordsRef.current.x + 20}px`,
            top: `${lastCoordsRef.current.y + 20}px`,
          }}
        >
          <div className="preview-layout">
            <div className="preview-text">
              <div className="preview-title">{data.title}</div>
              <div className="preview-description">{data.description}</div>
            </div>
            {data.image && (
              <div className={`preview-image ${data.pageType}`}>
                <img src={data.image} alt={data.title} />
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

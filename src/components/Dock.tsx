import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  DEFAULT_SIDEBAR_LINKS,
  normalizeRoute,
  type SidebarLink,
} from "../data/pages";
import { useLanguage } from "../i18n/LanguageContext";

const DOCK_KEY = "earthify-dock-hidden";

const DOCK_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.7,
};

const PILL_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.75,
};

interface DockProps {
  links: SidebarLink[] | null;
}

interface PillRect {
  x: number;
  width: number;
  visible: boolean;
}

export function Dock({ links }: DockProps) {
  const { t, lang } = useLanguage();
  const localizedDefaults: SidebarLink[] = [
    { href: "/mobs", label: t.nav.mobs, icon: DEFAULT_SIDEBAR_LINKS[0].icon },
    { href: "/biomes", label: t.nav.biomes, icon: DEFAULT_SIDEBAR_LINKS[1].icon },
    { href: "/structures", label: t.nav.structures, icon: DEFAULT_SIDEBAR_LINKS[2].icon },
    { href: "/items", label: t.nav.items, icon: DEFAULT_SIDEBAR_LINKS[3].icon },
    { href: "/blocks", label: t.nav.blocks, icon: DEFAULT_SIDEBAR_LINKS[4].icon },
  ];
  const navLinks = links ?? localizedDefaults;
  const isAnchorNav = navLinks.some((l) => l.href.startsWith("#"));
  const location = useLocation();
  const navigate = useNavigate();

  const [hidden, setHidden] = useState<boolean>(() => {
    try {
      return localStorage.getItem(DOCK_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [activeAnchor, setActiveAnchor] = useState<string>(
    isAnchorNav ? navLinks[0]?.href ?? "" : ""
  );
  const [pill, setPill] = useState<PillRect>({ x: 0, width: 0, visible: false });

  const sidebarRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());

  const currentPath = normalizeRoute(location.pathname);

  const isLinkActive = useCallback(
    (href: string): boolean => {
      if (isAnchorNav && href.startsWith("#")) {
        return activeAnchor === href;
      }
      const target = normalizeRoute(href);
      return (
        target !== "/" &&
        (currentPath === target || currentPath.startsWith(target + "/"))
      );
    },
    [isAnchorNav, activeAnchor, currentPath]
  );

  const activeHref =
    navLinks.find((item) => isLinkActive(item.href))?.href ?? null;
  const highlightedHref = hoveredHref ?? activeHref;

  const measurePill = useCallback(() => {
    if (!highlightedHref) {
      setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const el = linkRefs.current.get(highlightedHref);
    if (!el) {
      setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const nextX = el.offsetLeft;
    const nextW = el.offsetWidth;
    if (nextW <= 0) return;

    setPill((prev) => {
      if (prev.visible && prev.x === nextX && prev.width === nextW) return prev;
      return { x: nextX, width: nextW, visible: true };
    });
  }, [highlightedHref]);

  // Reset hover and initial anchor on route change
  useEffect(() => {
    setHoveredHref(null);
    if (isAnchorNav) {
      setActiveAnchor(navLinks[0]?.href ?? "");
    }
  }, [location.pathname, isAnchorNav, navLinks]);

  // Measure target button synchronously before paint for liquid spring glide
  useLayoutEffect(() => {
    measurePill();
  }, [measurePill, navLinks, lang]);

  // Re-measure on resize & font load
  useEffect(() => {
    const onResize = () => measurePill();
    window.addEventListener("resize", onResize, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measurePill).catch(() => {});
    }
    return () => window.removeEventListener("resize", onResize);
  }, [measurePill]);

  // Keep active anchor button scrolled into view when dock overflows horizontally
  useEffect(() => {
    if (!activeHref || hoveredHref) return;
    const sidebar = sidebarRef.current;
    const target = linkRefs.current.get(activeHref);
    if (!sidebar || !target) return;
    if (sidebar.scrollWidth <= sidebar.clientWidth + 4) return;
    const desired =
      target.offsetLeft - (sidebar.clientWidth - target.offsetWidth) / 2;
    const maxScroll = sidebar.scrollWidth - sidebar.clientWidth;
    const clamped = Math.max(0, Math.min(maxScroll, desired));
    sidebar.scrollTo({ left: clamped, behavior: "smooth" });
  }, [activeHref, hoveredHref]);

  // Scroll-spy for anchor sidebars (e.g. /addons)
  useEffect(() => {
    if (!isAnchorNav) return;

    let rafId = 0;
    function updateScrollSpy() {
      const headings = Array.from(
        document.querySelectorAll<HTMLElement>("main h2[id]")
      );
      if (headings.length === 0) return;

      let current = headings[0].id;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (atBottom) {
        current = headings[headings.length - 1].id;
      } else {
        for (const h of headings) {
          if (h.getBoundingClientRect().top <= 155) {
            current = h.id;
          }
        }
      }
      setActiveAnchor("#" + current);
    }

    function onScroll() {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        updateScrollSpy();
      });
    }

    const initRaf = requestAnimationFrame(updateScrollSpy);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(initRaf);
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isAnchorNav, location.pathname]);

  function toggleHidden(next: boolean) {
    setHidden(next);
    try {
      localStorage.setItem(DOCK_KEY, next ? "1" : "0");
    } catch {}
  }

  function handleClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    e.preventDefault();
    if (e.ctrlKey || e.metaKey || e.shiftKey) {
      window.open(href, "_blank", "noopener");
      return;
    }
    if (href.startsWith("#")) {
      setActiveAnchor(href);
      const target = document.getElementById(decodeURIComponent(href.slice(1)));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", href);
      }
      return;
    }
    navigate(href);
  }

  return (
    <>
      <motion.nav
        ref={sidebarRef}
        className="sidebar has-indicator"
        initial={false}
        animate={{
          x: "-50%",
          y: hidden ? 92 : 0,
          scale: hidden ? 0.92 : 1,
          opacity: hidden ? 0 : 1,
        }}
        transition={DOCK_SPRING}
        style={{ pointerEvents: hidden ? "none" : "auto" }}
        onPointerLeave={() => setHoveredHref(null)}
      >
        <motion.span
          className={`dock-indicator${hoveredHref ? " is-hovering" : ""}`}
          aria-hidden="true"
          initial={false}
          animate={{
            x: pill.x,
            width: pill.width,
            opacity: pill.visible ? 1 : 0,
          }}
          transition={PILL_SPRING}
        />

        <h3>Navigation</h3>
        {navLinks.map((item) => {
          const active = isLinkActive(item.href);
          return (
            <motion.a
              key={item.href}
              ref={(el) => {
                if (el) linkRefs.current.set(item.href, el);
                else linkRefs.current.delete(item.href);
              }}
              data-href={item.href}
              role="link"
              tabIndex={0}
              className={active ? "active" : undefined}
              whileTap={{ scale: 0.95 }}
              transition={DOCK_SPRING}
              onClick={(e) => handleClick(e, item.href)}
              onAuxClick={(e) => {
                if (e.button === 1 && !item.href.startsWith("#")) {
                  e.preventDefault();
                  window.open(item.href, "_blank", "noopener");
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (item.href.startsWith("#")) {
                    setActiveAnchor(item.href);
                    const target = document.getElementById(
                      decodeURIComponent(item.href.slice(1))
                    );
                    if (target) target.scrollIntoView({ behavior: "smooth" });
                  } else {
                    navigate(item.href);
                  }
                }
              }}
              onPointerEnter={() => setHoveredHref(item.href)}
            >
              {item.icon && (
                <img src={item.icon} alt={item.label} className="dock-icon" />
              )}
              <span className="dock-label">{item.label}</span>
            </motion.a>
          );
        })}

        <motion.button
          type="button"
          className="dock-toggle"
          aria-label={t.nav.hideDock}
          title={t.nav.hideDock}
          whileHover={{ y: 1 }}
          whileTap={{ scale: 0.9 }}
          transition={DOCK_SPRING}
          onClick={() => toggleHidden(true)}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </motion.button>
      </motion.nav>

      <AnimatePresence>
        {hidden && (
          <motion.button
            type="button"
            className="dock-peek visible"
            aria-label={t.nav.showDock}
            title={t.nav.showDock}
            initial={{ x: "-50%", y: 40, opacity: 0 }}
            animate={{ x: "-50%", y: 0, opacity: 1 }}
            exit={{ x: "-50%", y: 40, opacity: 0 }}
            whileHover={{ height: 38 }}
            whileTap={{ height: 34 }}
            transition={DOCK_SPRING}
            onClick={() => toggleHidden(false)}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="18 15 12 9 6 15" />
            </svg>
            <span>{t.nav.menu}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

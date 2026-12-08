import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import Fuse from "fuse.js";
import { SEARCH_PAGES } from "../data/searchIndex";
import { useLanguage } from "../i18n/LanguageContext";

const SPOTLIGHT_SPRING = {
  type: "spring" as const,
  stiffness: 500,
  damping: 36,
  mass: 0.6,
};

export function SpotlightSearch() {
  const { t, getLocalizedRouteTitle } = useLanguage();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [pos, setPos] = useState({ top: 0, left: 0, width: 448 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  const localizedIndex = useMemo(
    () =>
      SEARCH_PAGES.map((p) => ({
        ...p,
        localTitle: getLocalizedRouteTitle(p.url, p.title),
        localCategory: t.search.categories[p.category] ?? p.category,
      })),
    [getLocalizedRouteTitle, t]
  );

  const fuse = useMemo(
    () =>
      new Fuse(localizedIndex, {
        keys: [
          { name: "localTitle", weight: 0.55 },
          { name: "title", weight: 0.3 },
          { name: "localCategory", weight: 0.15 },
        ],
        threshold: 0.36,
        ignoreLocation: true,
        minMatchCharLength: 1,
      }),
    [localizedIndex]
  );

  const updatePos = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      top: Math.round(rect.bottom + 10),
      left: Math.round(rect.left),
      width: Math.round(rect.width),
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    updatePos();
    window.addEventListener("resize", updatePos, { passive: true });
    window.addEventListener("scroll", updatePos, { passive: true });
    return () => {
      window.removeEventListener("resize", updatePos);
      window.removeEventListener("scroll", updatePos);
    };
  }, [open, updatePos]);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const target = e.target as Node;
      if (
        containerRef.current?.contains(target) ||
        resultsRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    }
    function onGlobalKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    }
    document.addEventListener("click", onDocClick);
    window.addEventListener("keydown", onGlobalKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      window.removeEventListener("keydown", onGlobalKey);
    };
  }, []);

  const trimmed = query.trim();
  const matches = useMemo(() => {
    if (!trimmed) return [];
    return fuse.search(trimmed).map((r) => r.item);
  }, [trimmed, fuse]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [trimmed]);

  function handleSelect(url: string, newTab: boolean) {
    setOpen(false);
    if (newTab) {
      window.open(url, "_blank", "noopener");
    } else {
      navigate(url);
    }
  }

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
      return;
    }
    if (!open || matches.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % matches.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + matches.length) % matches.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = matches[selectedIndex] ?? matches[0];
      if (target) handleSelect(target.url, e.ctrlKey || e.metaKey);
    }
  }

  return (
    <div className="search-container" ref={containerRef}>
      <label>
        <input
          ref={inputRef}
          type="search"
          className="search-input"
          placeholder={t.search.placeholder}
          value={query}
          onChange={(e) => {
            const val = e.target.value;
            setQuery(val);
            if (val.trim().length > 0) {
              updatePos();
              setOpen(true);
            } else {
              setOpen(false);
            }
          }}
          onFocus={() => {
            if (query.trim().length > 0) {
              updatePos();
              setOpen(true);
            }
          }}
          onKeyDown={handleInputKeyDown}
        />
      </label>

      {createPortal(
        <AnimatePresence>
          {open && trimmed.length > 0 && (
            <motion.div
              ref={resultsRef}
              className="search-results"
              data-lenis-prevent
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.975 }}
              transition={SPOTLIGHT_SPRING}
              style={{
                display: "block",
                top: `${pos.top}px`,
                left: `${pos.left}px`,
                width: `${pos.width}px`,
                transformOrigin: "top center",
              }}
            >
              {matches.length === 0 ? (
                <div className="search-item">{t.search.nothingFound}</div>
              ) : (
                matches.map((page, idx) => (
                  <div
                    key={page.url}
                    className={`search-item${idx === selectedIndex ? " is-selected" : ""}`}
                    role="link"
                    tabIndex={0}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={(e) =>
                      handleSelect(
                        page.url,
                        e.ctrlKey || e.metaKey || e.shiftKey
                      )
                    }
                    onAuxClick={(e) => {
                      if (e.button === 1) {
                        e.preventDefault();
                        handleSelect(page.url, true);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleSelect(page.url, e.ctrlKey || e.metaKey);
                      }
                    }}
                  >
                    <div className="search-item-content">
                      <div className="search-item-text">
                        <strong className={`rarity-${page.rarity ?? "common"}`}>
                          {page.localTitle}
                        </strong>
                        <br />
                        <small>{page.localCategory}</small>
                      </div>
                      {page.icon && (
                        <img
                          className="search-item-icon"
                          src={page.icon}
                          alt={page.localTitle}
                        />
                      )}
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}

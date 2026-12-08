import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { LOCALE_MAP, LOCALES, type LocaleCode } from "../i18n/locales";
import { useLanguage } from "../i18n/LanguageContext";

const POPOVER_SPRING = {
  type: "spring" as const,
  stiffness: 480,
  damping: 34,
  mass: 0.6,
};

export function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, right: 20 });
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const updatePos = useCallback(() => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      top: Math.round(rect.bottom + 8),
      right: Math.round(window.innerWidth - rect.right),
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
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      const target = e.target as Node;
      if (
        btnRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("click", onDocClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function selectLang(code: LocaleCode) {
    setLang(code);
    setOpen(false);
  }

  const current = LOCALE_MAP[lang];

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className={`lang-toggle${open ? " open" : ""}`}
        aria-label={t.languageLabel}
        aria-expanded={open}
        title={`${t.languageLabel}: ${current.label}`}
        onClick={() => {
          updatePos();
          setOpen((v) => !v);
        }}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        <span className="lang-code">{current.short}</span>
      </button>

      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              ref={menuRef}
              className="lang-menu"
              data-lenis-prevent
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.96 }}
              transition={POPOVER_SPRING}
              style={{
                top: `${pos.top}px`,
                right: `${pos.right}px`,
                transformOrigin: "top right",
              }}
            >
              {LOCALES.map((item) => {
                const active = item.code === lang;
                return (
                  <button
                    key={item.code}
                    type="button"
                    className={`lang-option${active ? " active" : ""}`}
                    onClick={() => selectLang(item.code)}
                  >
                    <span className="lang-option-main">
                      <strong>{item.label}</strong>
                      <small>{item.sublabel}</small>
                    </span>
                    <span className="lang-option-badge">{item.short}</span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}

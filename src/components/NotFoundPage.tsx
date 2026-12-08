import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { useLanguage } from "../i18n/LanguageContext";

export function NotFoundPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  useEffect(() => {
    document.title = "404 - Earthify Wiki";
  }, []);

  function go(url: string, newTab: boolean) {
    if (newTab) {
      window.open(url, "_blank", "noopener");
    } else {
      navigate(url);
    }
  }

  return (
    <motion.main
      className="main error-main"
      initial={{ opacity: 0, y: 12, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.99 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="error-shell">
        <section className="error-panel">
          <div className="error-header">
            <span>{t.notFound.header}</span>
            <span className="error-badge">ERR 404</span>
          </div>

          <div className="error-body">
            <div className="error-code">404</div>
            <div className="error-subtitle">{t.notFound.subtitle}</div>
            <p className="error-desc">{t.notFound.desc}</p>

            <div className="error-actions">
              <a
                className="error-cta"
                data-href="/"
                role="link"
                tabIndex={0}
                onClick={(e) => {
                  e.preventDefault();
                  go("/", e.ctrlKey || e.metaKey || e.shiftKey);
                }}
                onAuxClick={(e) => {
                  if (e.button === 1) {
                    e.preventDefault();
                    go("/", true);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    go("/", e.ctrlKey || e.metaKey);
                  }
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 12H5" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                <span>{t.notFound.mainPage}</span>
              </a>
              <div className="error-links">
                {[
                  { href: "/biomes", label: t.nav.biomes, icon: "/assets/images/biomes/rosewood_grove.svg" },
                  { href: "/items", label: t.nav.items, icon: "/assets/images/items/bestiary.svg" },
                  { href: "/mobs", label: t.nav.mobs, icon: "/assets/images/spawn_eggs/fancy_chicken.svg" },
                ].map((chip) => (
                  <a
                    key={chip.href}
                    className="error-chip"
                    data-href={chip.href}
                    role="link"
                    tabIndex={0}
                    onClick={(e) => {
                      e.preventDefault();
                      go(chip.href, e.ctrlKey || e.metaKey || e.shiftKey);
                    }}
                    onAuxClick={(e) => {
                      if (e.button === 1) {
                        e.preventDefault();
                        go(chip.href, true);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        go(chip.href, e.ctrlKey || e.metaKey);
                      }
                    }}
                  >
                    <img src={chip.icon} alt="" />
                    <span>{chip.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </motion.main>
  );
}

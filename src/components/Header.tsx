import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SpotlightSearch } from "./SpotlightSearch";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "../i18n/LanguageContext";

const THEME_KEY = "earthify-theme";

export function Header() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [isLight, setIsLight] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === "light";
    } catch {
      return false;
    }
  });
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    document.documentElement.classList.toggle("light", isLight);
    document.body.classList.toggle("light", isLight);
  }, [isLight]);

  function toggleTheme() {
    document.documentElement.classList.add("theme-transitioning");
    const next = !isLight;
    setIsLight(next);
    try {
      localStorage.setItem(THEME_KEY, next ? "light" : "dark");
    } catch {}
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      document.documentElement.classList.remove("theme-transitioning");
    }, 420);
  }

  return (
    <header className="header">
      <div className="brand">
        <a
          data-href="/"
          role="link"
          tabIndex={0}
          style={{ color: "inherit", textDecoration: "none" }}
          aria-label="Earthify Wiki Home"
          onClick={(e) => {
            e.preventDefault();
            if (e.ctrlKey || e.metaKey || e.shiftKey) {
              window.open("/", "_blank", "noopener");
            } else {
              navigate("/");
            }
          }}
          onAuxClick={(e) => {
            if (e.button === 1) {
              e.preventDefault();
              window.open("/", "_blank", "noopener");
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              navigate("/");
            }
          }}
        />
      </div>

      <SpotlightSearch />

      <div className="header-controls">
        <LanguageSwitcher />

        <button
          type="button"
          className="theme-toggle"
          aria-label={isLight ? t.theme.toDark : t.theme.toLight}
          title={isLight ? t.theme.toDark : t.theme.toLight}
          onClick={toggleTheme}
        >
          <span className="theme-icon icon-sun" aria-hidden="true">
            <svg viewBox="0 0 8 8" width="22" height="22" shapeRendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="0" width="8" height="8" fill="#d99a1e" />
              <rect x="1" y="1" width="6" height="6" fill="#f7d348" />
              <rect x="2" y="2" width="4" height="4" fill="#fff59d" />
              <rect x="3" y="3" width="2" height="2" fill="#ffffff" />
            </svg>
          </span>
          <span className="theme-icon icon-moon" aria-hidden="true">
            <svg viewBox="0 0 8 8" width="22" height="22" shapeRendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="0" width="8" height="8" fill="#8e9eb0" />
              <rect x="1" y="1" width="6" height="6" fill="#cfdbe6" />
              <rect x="2" y="2" width="4" height="4" fill="#eef5fc" />
              <rect x="2" y="2" width="1" height="1" fill="#a8b8c8" />
              <rect x="5" y="4" width="1" height="2" fill="#b4c4d4" />
              <rect x="3" y="5" width="1" height="1" fill="#9fb0c2" />
            </svg>
          </span>
        </button>
      </div>
    </header>
  );
}

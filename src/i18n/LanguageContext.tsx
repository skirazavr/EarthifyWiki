import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  detectInitialLocale,
  LOCALE_MAP,
  type LocaleCode,
} from "./locales";
import { UI_STRINGS, type UiStrings } from "./ui";
import modNamesRaw from "./modNames.json";
import {
  getPageByPath,
  normalizeRoute,
  type SidebarLink,
  type WikiPageData,
} from "../data/pages";

export interface LocalizedPageOverride {
  title?: string;
  h1?: string;
  mainHtml?: string;
  sidebarLinks?: SidebarLink[] | null;
  previewDescription?: string;
}

type LocaleBundle = Record<string, LocalizedPageOverride>;

const modNames = modNamesRaw as {
  routeTitles: Record<string, Record<LocaleCode, string>>;
  recipeItemNames: Record<string, Record<LocaleCode, string>>;
};

const bundleCache = new Map<LocaleCode, LocaleBundle>();

async function loadLocaleBundle(lang: LocaleCode): Promise<LocaleBundle> {
  if (lang === "en") return {};
  const cached = bundleCache.get(lang);
  if (cached) return cached;

  try {
    let mod: { default: LocaleBundle };
    switch (lang) {
      case "ru":
        mod = await import("../data/locales/ru.json");
        break;
      case "uk":
        mod = await import("../data/locales/uk.json");
        break;
      case "be":
        mod = await import("../data/locales/be.json");
        break;
      case "be-latn":
        mod = await import("../data/locales/be-latn.json");
        break;
      case "pl":
        mod = await import("../data/locales/pl.json");
        break;
      default:
        return {};
    }
    bundleCache.set(lang, mod.default);
    return mod.default;
  } catch {
    return {};
  }
}

interface LanguageContextValue {
  lang: LocaleCode;
  setLang: (next: LocaleCode) => void;
  t: UiStrings;
  loadingLocale: boolean;
  getLocalizedPage: (pathname: string) => WikiPageData | null;
  getLocalizedRouteTitle: (route: string, fallback: string) => string;
  getLocalizedRecipeName: (itemId: string, fallback: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LocaleCode>(detectInitialLocale);
  const [bundle, setBundle] = useState<LocaleBundle>({});
  const [loadingLocale, setLoadingLocale] = useState(false);

  useEffect(() => {
    document.documentElement.lang = LOCALE_MAP[lang].htmlLang;
    try {
      localStorage.setItem("earthify-lang", lang);
    } catch {}

    if (lang === "en") {
      setBundle({});
      setLoadingLocale(false);
      return;
    }

    let cancelled = false;
    setLoadingLocale(true);
    loadLocaleBundle(lang).then((loaded) => {
      if (!cancelled) {
        setBundle(loaded);
        setLoadingLocale(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const setLang = useCallback((next: LocaleCode) => {
    setLangState(next);
  }, []);

  const t = UI_STRINGS[lang];

  const getLocalizedRouteTitle = useCallback(
    (route: string, fallback: string): string => {
      const key = normalizeRoute(route);
      if (modNames.routeTitles[key]?.[lang]) {
        return modNames.routeTitles[key][lang];
      }
      if (t.structures[key]) {
        return t.structures[key];
      }
      if (bundle[key]?.h1) {
        return bundle[key].h1!;
      }
      return fallback;
    },
    [lang, t, bundle]
  );

  const getLocalizedRecipeName = useCallback(
    (itemId: string, fallback: string): string => {
      return modNames.recipeItemNames[itemId]?.[lang] || fallback;
    },
    [lang]
  );

  const getLocalizedPage = useCallback(
    (pathname: string): WikiPageData | null => {
      const base = getPageByPath(pathname);
      if (!base) return null;
      if (lang === "en") return base;

      const ov = bundle[base.route];
      const locH1 =
        ov?.h1 || getLocalizedRouteTitle(base.route, base.h1);
      const locTitle =
        ov?.title ||
        (base.route === "/" ? "Earthify Wiki" : `${locH1} - Earthify Wiki`);
      const locDesc = ov?.previewDescription || base.preview.description;

      return {
        ...base,
        title: locTitle,
        h1: locH1,
        mainHtml: ov?.mainHtml || base.mainHtml,
        sidebarLinks:
          ov?.sidebarLinks !== undefined ? ov.sidebarLinks : base.sidebarLinks,
        preview: {
          ...base.preview,
          title: locH1,
          description: locDesc,
        },
      };
    },
    [lang, bundle, getLocalizedRouteTitle]
  );

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t,
        loadingLocale,
        getLocalizedPage,
        getLocalizedRouteTitle,
        getLocalizedRecipeName,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

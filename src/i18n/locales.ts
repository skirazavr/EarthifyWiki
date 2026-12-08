export type LocaleCode = "en" | "ru" | "uk" | "be" | "be-latn" | "pl";

export interface LocaleInfo {
  code: LocaleCode;
  short: string;
  label: string;
  sublabel: string;
  htmlLang: string;
}

export const LOCALES: LocaleInfo[] = [
  { code: "en", short: "EN", label: "English", sublabel: "English", htmlLang: "en" },
  { code: "ru", short: "RU", label: "Русский", sublabel: "Russian", htmlLang: "ru" },
  { code: "uk", short: "UK", label: "Українська", sublabel: "Ukrainian", htmlLang: "uk" },
  { code: "be", short: "BE", label: "Беларуская", sublabel: "Кірыліца", htmlLang: "be" },
  { code: "be-latn", short: "ŁAC", label: "Biełaruskaja", sublabel: "Łacinka", htmlLang: "be-Latn" },
  { code: "pl", short: "PL", label: "Polski", sublabel: "Polish", htmlLang: "pl" },
];

export const LOCALE_MAP: Record<LocaleCode, LocaleInfo> = Object.fromEntries(
  LOCALES.map((l) => [l.code, l])
) as Record<LocaleCode, LocaleInfo>;

export function isLocaleCode(value: string | null | undefined): value is LocaleCode {
  return Boolean(value && value in LOCALE_MAP);
}

export function detectInitialLocale(): LocaleCode {
  try {
    const saved = localStorage.getItem("earthify-lang");
    if (isLocaleCode(saved)) return saved;
  } catch {}

  if (typeof navigator !== "undefined") {
    const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const raw of langs) {
      const lower = (raw || "").toLowerCase();
      if (lower.startsWith("be-latn")) return "be-latn";
      if (lower.startsWith("be")) return "be";
      if (lower.startsWith("uk")) return "uk";
      if (lower.startsWith("ru")) return "ru";
      if (lower.startsWith("pl")) return "pl";
      if (lower.startsWith("en")) return "en";
    }
  }
  return "en";
}

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import type { WikiPageData } from "../data/pages";
import { SEARCH_PAGES } from "../data/searchIndex";
import { useLanguage } from "../i18n/LanguageContext";

interface CardItem {
  href: string;
  name: string;
  img: string;
  alt: string;
  section: string;
  rarity?: "common" | "unique" | "legendary" | "mythical";
}

interface ParsedCategory {
  introHtml: string;
  sections: string[];
  items: CardItem[];
}

const rarityLookup = new Map(
  SEARCH_PAGES.map((p) => [p.url, p.rarity ?? "common"])
);

function parseCategoryHtml(html: string): ParsedCategory {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const introParts: string[] = [];
  for (const child of Array.from(doc.body.children)) {
    if (child.tagName === "H1") continue;
    if (child.tagName === "HR" || child.tagName === "H2" || child.classList.contains("grid")) {
      break;
    }
    introParts.push(child.outerHTML);
  }

  const sections: string[] = [];
  const items: CardItem[] = [];
  let currentSection = "All";

  for (const child of Array.from(doc.body.children)) {
    if (child.tagName === "H2") {
      currentSection = child.textContent?.trim() || "Other";
      if (!sections.includes(currentSection)) sections.push(currentSection);
    } else if (child.classList.contains("grid")) {
      child.querySelectorAll<HTMLAnchorElement>("a.card").forEach((a) => {
        const href = a.getAttribute("href") || "/";
        const imgEl = a.querySelector("img");
        const nameEl = a.querySelector(".name");
        items.push({
          href,
          name: nameEl?.textContent?.trim() || "",
          img: imgEl?.getAttribute("src") || "",
          alt: imgEl?.getAttribute("alt") || "",
          section: currentSection,
          rarity: rarityLookup.get(href),
        });
      });
    }
  }

  return {
    introHtml: introParts.join(""),
    sections,
    items,
  };
}

const CARD_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 34,
  mass: 0.7,
};

export function CategoryGridPage({ page }: { page: WikiPageData }) {
  const navigate = useNavigate();
  const { t, getLocalizedRouteTitle } = useLanguage();
  const parsed = useMemo(() => parseCategoryHtml(page.mainHtml), [page.mainHtml]);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [rarityFilter, setRarityFilter] = useState<string>("All");

  const isItemsPage = page.route === "/items";

  useEffect(() => {
    document.title = page.title;
    setActiveFilter("All");
    setRarityFilter("All");
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [page.route, page.title]);

  const filteredItems = useMemo(() => {
    return parsed.items.filter((item) => {
      const matchSection =
        activeFilter === "All" || item.section === activeFilter;
      const matchRarity =
        !isItemsPage ||
        rarityFilter === "All" ||
        item.rarity === rarityFilter.toLowerCase();
      return matchSection && matchRarity;
    });
  }, [parsed.items, activeFilter, rarityFilter, isItemsPage]);

  const visibleSections = useMemo(() => {
    if (activeFilter !== "All") return [activeFilter];
    return parsed.sections.filter((sec) =>
      filteredItems.some((item) => item.section === sec)
    );
  }, [activeFilter, parsed.sections, filteredItems]);

  const filterOptions = ["All", ...parsed.sections];
  const rarityOptions = ["All", "Unique", "Legendary", "Mythical"];

  return (
    <motion.main
      key={page.route}
      className="main"
      initial={{ opacity: 0, y: 10, scale: 0.992 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.995 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      <h1>{page.h1}</h1>

      <div dangerouslySetInnerHTML={{ __html: parsed.introHtml }} />

      <div className="filter-bar" role="toolbar" aria-label="Category filters">
        <div className="filter-group">
          {filterOptions.map((opt) => {
            const count =
              opt === "All"
                ? parsed.items.length
                : parsed.items.filter((i) => i.section === opt).length;
            const shortLabel =
              opt === "All"
                ? t.filters.all
                : t.filters.sections[opt] ??
                  opt
                    .replace(/ Mobs$/, "")
                    .replace("Special Items & Progression", "Special");
            const active = activeFilter === opt;
            return (
              <button
                key={opt}
                type="button"
                className={`filter-chip${active ? " active" : ""}`}
                onClick={() => setActiveFilter(opt)}
              >
                <span>{shortLabel}</span>
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        {isItemsPage && (
          <div className="filter-group filter-rarity">
            {rarityOptions.map((r) => {
              const active = rarityFilter === r;
              return (
                <button
                  key={r}
                  type="button"
                  className={`filter-chip${active ? " active" : ""}${r !== "All" ? ` rarity-${r.toLowerCase()}` : ""}`}
                  onClick={() => setRarityFilter(r)}
                >
                  {t.filters.rarities[r] ?? r}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <hr />

      {visibleSections.length === 0 ? (
        <p className="filter-empty">{t.filters.empty}</p>
      ) : (
        visibleSections.map((section) => {
          const sectionItems = filteredItems.filter(
            (item) => item.section === section
          );
          return (
            <section key={section} className="category-section">
              <h2>{section}</h2>
              <motion.div layout className="grid">
                <AnimatePresence mode="popLayout">
                  {sectionItems.map((item) => (
                    <motion.div
                      key={item.href}
                      layout
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={CARD_SPRING}
                    >
                      <a
                        className="card"
                        data-href={item.href}
                        role="link"
                        tabIndex={0}
                        onClick={(e) => {
                          e.preventDefault();
                          if (e.ctrlKey || e.metaKey || e.shiftKey) {
                            window.open(item.href, "_blank", "noopener");
                          } else {
                            navigate(item.href);
                          }
                        }}
                        onAuxClick={(e) => {
                          if (e.button === 1) {
                            e.preventDefault();
                            window.open(item.href, "_blank", "noopener");
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            navigate(item.href);
                          }
                        }}
                      >
                        <img src={item.img} alt={getLocalizedRouteTitle(item.href, item.alt)} />
                        <span className="name">{getLocalizedRouteTitle(item.href, item.name)}</span>
                      </a>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </section>
          );
        })
      )}
    </motion.main>
  );
}

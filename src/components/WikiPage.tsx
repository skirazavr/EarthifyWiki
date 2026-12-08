import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { toast } from "sonner";
import Prism from "prismjs";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-java";
import "prismjs/components/prism-json";
import "prismjs/components/prism-groovy";
import "prismjs/components/prism-properties";
import { getPageByPath, type WikiPageData } from "../data/pages";
import { useLanguage } from "../i18n/LanguageContext";
import {
  RECIPE_ITEM_INFO,
  RECIPE_LAYOUTS,
  RECIPE_SLOT_SIZE,
} from "../data/recipes";

interface WikiPageProps {
  page: WikiPageData;
}

export function WikiPage({ page }: WikiPageProps) {
  const { t, lang, getLocalizedRecipeName } = useLanguage();
  const mainRef = useRef<HTMLElement | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Set document title, dynamic meta description, & handle scroll / hash
  useEffect(() => {
    document.title = page.title;
    const desc = page.preview?.description;
    if (desc) {
      let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "description";
        document.head.appendChild(meta);
      }
      meta.content = desc;
    }
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [page.route, page.title, page.preview?.description, location.hash]);

  // Smooth entrance animation & bind interactive widgets inside mainHtml
  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    // 1. Mob Adult/Baby & Variant switchers
    main.querySelectorAll<HTMLElement>(".entity-preview").forEach((preview) => {
      const image = preview.querySelector<HTMLImageElement>(".entity-image");
      const entity = preview.dataset.entity;
      if (!image || !entity) return;

      const ageButtons = preview.querySelectorAll<HTMLElement>("[data-age]");
      const variantButtons =
        preview.querySelectorAll<HTMLElement>("[data-variant]");

      let age =
        preview.querySelector<HTMLElement>("[data-age].active")?.dataset.age ??
        "adult";
      let variant =
        preview.querySelector<HTMLElement>("[data-variant].active")?.dataset
          .variant ?? null;

      function updateImage() {
        const filename = variant
          ? `${entity}_${variant}_${age}.png`
          : `${entity}_${age}.png`;
        image!.src = `/assets/images/mobs/${filename}`;
        const ageName = age === "adult" ? "Adult" : "Baby";
        image!.alt = variant
          ? `${variant.charAt(0).toUpperCase() + variant.slice(1)} ${entity} (${ageName})`
          : `${ageName} ${entity}`;
      }

      ageButtons.forEach((btn) => {
        btn.onclick = () => {
          age = btn.dataset.age ?? "adult";
          ageButtons.forEach((b) => b.classList.toggle("active", b === btn));
          updateImage();
        };
      });

      variantButtons.forEach((btn) => {
        btn.onclick = () => {
          variant = btn.dataset.variant ?? null;
          variantButtons.forEach((b) =>
            b.classList.toggle("active", b === btn)
          );
          updateImage();
        };
      });

      updateImage();
    });

    // 2. Auto-highlight plain code blocks with PrismJS (preserves hand-styled spans)
    main.querySelectorAll<HTMLElement>(".code-block").forEach((block) => {
      const codeEl = block.querySelector<HTMLElement>("pre > code");
      if (!codeEl || codeEl.querySelector("span")) return;
      const headerLabel = (
        block.querySelector(".code-header > span")?.textContent ?? ""
      ).toLowerCase();
      const lang = headerLabel.includes("json")
        ? "json"
        : headerLabel.includes("properties")
          ? "properties"
          : headerLabel.includes("gradle") || headerLabel.includes("groovy")
            ? "groovy"
            : "java";
      const grammar = Prism.languages[lang] ?? Prism.languages.java;
      if (grammar) {
        codeEl.innerHTML = Prism.highlight(
          codeEl.textContent ?? "",
          grammar,
          lang
        );
      }
    });

    // 2b. Copy buttons in macOS code blocks
    main.querySelectorAll<HTMLButtonElement>(".copy-btn").forEach((button) => {
      if (!button.getAttribute("aria-label")) {
        button.setAttribute("aria-label", "Copy code");
      }
      button.title = t.copyCode;
      let timer: number | undefined;
      button.onclick = async () => {
        const code = button.closest(".code-block")?.querySelector("code");
        if (!code) return;
        await navigator.clipboard.writeText(code.textContent ?? "");
        button.classList.add("copied");
        button.title = t.copied;
        toast.success(t.toasts.copied);
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          button.classList.remove("copied");
          button.title = t.copyCode;
        }, 2000);
      };
    });

    // 3. Recipe slot rendering & responsive resize
    function renderRecipes() {
      if (!main) return;
      main.querySelectorAll<HTMLElement>(".recipe-image").forEach((recipe) => {
        recipe.querySelectorAll(".recipe-slot").forEach((s) => s.remove());
        const type = recipe.dataset.type || "crafting";
        const layout = RECIPE_LAYOUTS[type];
        if (!layout) return;

        const scale = (recipe.clientWidth || layout.width) / layout.width;
        for (const [key, pos] of Object.entries(layout.slots)) {
          const item = recipe.dataset[key];
          if (!item) continue;
          const slot = document.createElement("div");
          slot.className = "recipe-slot";
          slot.style.left = `${pos[0] * scale}px`;
          slot.style.top = `${pos[1] * scale}px`;
          slot.style.width = `${RECIPE_SLOT_SIZE * scale}px`;
          slot.style.height = `${RECIPE_SLOT_SIZE * scale}px`;
          slot.dataset.item = item;
          slot.style.backgroundImage = `url("/assets/images/items/${item}.svg")`;
          recipe.appendChild(slot);
        }
      });
    }

    const recipeRaf = requestAnimationFrame(renderRecipes);
    window.addEventListener("resize", renderRecipes, { passive: true });

    // 4. Recipe tooltip hover
    let tooltip = document.getElementById("item-tooltip");
    if (!tooltip) {
      tooltip = document.createElement("div");
      tooltip.id = "item-tooltip";
      document.body.appendChild(tooltip);
    }

    function hideTooltip() {
      if (tooltip) {
        tooltip.style.display = "none";
        tooltip.style.color = "#eaecf0";
      }
    }

    function onMouseOver(e: MouseEvent) {
      const slot = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        ".recipe-slot"
      );
      if (!slot || !tooltip) return;
      const id = slot.dataset.item ?? "";
      const info = RECIPE_ITEM_INFO[id];
      const fallback = info
        ? info.name
        : id.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());
      tooltip.textContent = getLocalizedRecipeName(id, fallback);
      tooltip.style.color = info ? info.color : "#eaecf0";
      tooltip.style.display = "flex";
    }

    function onMouseMove(e: MouseEvent) {
      if (!tooltip || tooltip.style.display === "none") return;
      const offset = 16;
      let x = e.clientX + offset;
      let y = e.clientY + offset;
      if (x + tooltip.offsetWidth > window.innerWidth - 8) {
        x = e.clientX - tooltip.offsetWidth - offset;
      }
      if (y + tooltip.offsetHeight > window.innerHeight - 8) {
        y = e.clientY - tooltip.offsetHeight - offset;
      }
      tooltip.style.left = `${x}px`;
      tooltip.style.top = `${y}px`;
    }

    function onMouseOut(e: MouseEvent) {
      if ((e.target as HTMLElement | null)?.closest(".recipe-slot")) {
        hideTooltip();
      }
    }

    main.addEventListener("mouseover", onMouseOver);
    main.addEventListener("mousemove", onMouseMove);
    main.addEventListener("mouseout", onMouseOut);
    window.addEventListener("scroll", hideTooltip, { passive: true });

    // 5. Detect broken internal links, missing #anchors, and missing static files
    const abortCtrl = new AbortController();

    function markBroken(a: HTMLAnchorElement) {
      a.classList.add("broken-link");
      a.setAttribute("aria-disabled", "true");
      a.title = t.brokenLinkTitle;
    }

    function hasAnchorInHtml(html: string, id: string): boolean {
      const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`id=["']${escaped}["']`, "i").test(html);
    }

    main.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      if (
        !href ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:")
      ) {
        return;
      }

      // Move href into data-href so browser doesn't show URL preview bar on hover
      a.dataset.href = href;
      a.removeAttribute("href");
      a.setAttribute("role", "link");
      a.setAttribute("tabindex", "0");
      a.style.cursor = "pointer";

      if (href.startsWith("#")) {
        const id = decodeURIComponent(href.slice(1));
        if (id && !document.getElementById(id)) {
          markBroken(a);
        }
        return;
      }

      let u: URL;
      try {
        u = new URL(href, window.location.origin);
      } catch {
        markBroken(a);
        return;
      }

      if (u.origin !== window.location.origin) return;

      // Static file link (e.g. .jar download)
      if (/\.(jar|png|jpg|jpeg|svg|webp|zip|pdf|json)$/i.test(u.pathname)) {
        fetch(u.href, { method: "HEAD", cache: "no-store", signal: abortCtrl.signal })
          .then((res) => {
            const ct = (res.headers.get("content-type") || "").toLowerCase();
            if (!res.ok || ct.includes("text/html")) {
              markBroken(a);
            }
          })
          .catch(() => {
            if (!abortCtrl.signal.aborted) markBroken(a);
          });
        return;
      }

      const targetPage = getPageByPath(u.pathname);
      if (!targetPage) {
        markBroken(a);
        return;
      }

      if (u.hash) {
        const id = decodeURIComponent(u.hash.slice(1));
        if (id && !hasAnchorInHtml(targetPage.mainHtml, id)) {
          markBroken(a);
        }
      }
    });

    function navigateLink(link: HTMLAnchorElement, newTab: boolean) {
      if (link.classList.contains("broken-link")) {
        toast.error(t.toasts.brokenLink);
        return;
      }
      const href = link.dataset.href || link.getAttribute("href");
      if (
        !href ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:")
      ) {
        return;
      }
      if (href.startsWith("#")) {
        const anchor = document.getElementById(decodeURIComponent(href.slice(1)));
        if (anchor) anchor.scrollIntoView({ behavior: "smooth" });
        return;
      }
      let u: URL;
      try {
        u = new URL(href, window.location.origin);
      } catch {
        return;
      }
      if (
        u.origin !== window.location.origin ||
        /\.(jar|png|jpg|jpeg|svg|webp|zip|pdf|json)$/i.test(u.pathname)
      ) {
        if (newTab || u.origin !== window.location.origin) {
          window.open(u.href, "_blank", "noopener");
        } else {
          window.location.href = u.href;
        }
        return;
      }
      if (newTab) {
        window.open(u.pathname + u.hash, "_blank", "noopener");
      } else {
        navigate(u.pathname + u.hash);
      }
    }

    // 6. Intercept links via data-href & strictly block broken links
    function onClick(e: MouseEvent) {
      const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        "a[data-href], a[href]"
      );
      if (!link) return;
      e.preventDefault();
      e.stopPropagation();
      navigateLink(link, e.ctrlKey || e.metaKey || e.shiftKey);
    }

    function onAuxClick(e: MouseEvent) {
      if (e.button !== 1) return;
      const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        "a[data-href], a[href]"
      );
      if (!link) return;
      e.preventDefault();
      e.stopPropagation();
      navigateLink(link, true);
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Enter" && e.key !== " ") return;
      const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        "a[data-href], a[href]"
      );
      if (!link) return;
      e.preventDefault();
      e.stopPropagation();
      navigateLink(link, e.ctrlKey || e.metaKey);
    }

    main.addEventListener("click", onClick);
    main.addEventListener("auxclick", onAuxClick);
    main.addEventListener("keydown", onKeyDown);

    return () => {
      abortCtrl.abort();
      cancelAnimationFrame(recipeRaf);
      window.removeEventListener("resize", renderRecipes);
      window.removeEventListener("scroll", hideTooltip);
      main.removeEventListener("mouseover", onMouseOver);
      main.removeEventListener("mousemove", onMouseMove);
      main.removeEventListener("mouseout", onMouseOut);
      main.removeEventListener("click", onClick);
      main.removeEventListener("auxclick", onAuxClick);
      main.removeEventListener("keydown", onKeyDown);
      hideTooltip();
    };
  }, [page.route, page.mainHtml, lang, t, getLocalizedRecipeName, navigate]);

  return (
    <motion.main
      ref={mainRef}
      key={`${page.route}:${lang}`}
      className={`main${page.fullBleedInfobox ? " full-bleed-infobox" : ""}`}
      initial={{ opacity: 0, y: 10, scale: 0.992 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.995 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      dangerouslySetInnerHTML={{ __html: page.mainHtml }}
    />
  );
}

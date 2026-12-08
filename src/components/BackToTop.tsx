import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLanguage } from "../i18n/LanguageContext";

const BTN_SPRING = {
  type: "spring" as const,
  stiffness: 440,
  damping: 30,
};

export function BackToTop() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 300);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          id="backToTop"
          className="visible"
          aria-label={t.backToTop}
          title={t.backToTop}
          initial={{ opacity: 0, y: 16, scale: 0.84 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.84 }}
          whileHover={{ y: -4, scale: 1.07 }}
          whileTap={{ scale: 0.92 }}
          transition={BTN_SPRING}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        />
      )}
    </AnimatePresence>
  );
}

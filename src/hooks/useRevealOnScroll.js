import { useEffect } from "react";

// Fades each <section> (and, one after another, the items in its .container)
// up into place the first time it scrolls into view. Styles are in index.css.
//
// - Sections already on screen when the page loads are left alone, so nothing
//   flashes and a deep link like #contact shows its section immediately.
// - Content is only hidden by JavaScript, so it stays visible if JS fails.
// - Skipped entirely for visitors who prefer reduced motion.
// - Once a section has animated, the classes are removed so components'
//   own hover transitions work normally again.

const SECTION_SELECTOR = "section";
const ITEM_SELECTOR = ":scope > .container > *";
const STAGGER_MS = 80;
const MAX_STAGGER = 6;
// Longest transition in index.css (600ms) + base delay (150ms) + max stagger.
const CLEANUP_MS = 600 + 150 + STAGGER_MS * MAX_STAGGER + 100;

const isOnScreen = (el) => {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight && rect.bottom > 0;
};

const useRevealOnScroll = () => {
  useEffect(() => {
    if (typeof window.IntersectionObserver !== "function") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const timers = [];
    const sections = [...document.querySelectorAll(SECTION_SELECTOR)].filter(
      (el) => !isOnScreen(el)
    );

    const reveal = (section) => {
      section.querySelectorAll(ITEM_SELECTOR).forEach((item, i) => {
        item.style.setProperty("--reveal-index", Math.min(i, MAX_STAGGER));
      });
      section.classList.add("is-revealed");

      timers.push(
        setTimeout(() => {
          section.classList.remove("reveal", "is-revealed");
          section.querySelectorAll(ITEM_SELECTOR).forEach((item) => {
            item.style.removeProperty("--reveal-index");
          });
        }, CLEANUP_MS)
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          reveal(entry.target);
        });
      },
      // Start once a section is about 10% of the way up the screen.
      { rootMargin: "0px 0px -10% 0px" }
    );

    sections.forEach((section) => {
      section.classList.add("reveal");
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      sections.forEach((section) => section.classList.remove("reveal", "is-revealed"));
    };
  }, []);
};

export default useRevealOnScroll;

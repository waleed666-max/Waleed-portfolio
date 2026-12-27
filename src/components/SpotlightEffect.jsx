import { useEffect } from "react";

const CARD_SELECTOR = ".project-card, .highlight-card, .skill-panel";

export default function SpotlightEffect() {
  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reducedMotion) return;

    function handleMove(e) {
      const card = e.target.closest(CARD_SELECTOR);
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;

      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      card.style.setProperty("--rx", `${(-py * 3).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${(px * 3).toFixed(2)}deg`);
      card.classList.add("is-spotlit");
    }

    function handleOut(e) {
      const card = e.target.closest(CARD_SELECTOR);
      if (!card) return;
      if (card.contains(e.relatedTarget)) return;
      card.classList.remove("is-spotlit");
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
    }

    document.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseout", handleOut, { passive: true });
    return () => {
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseout", handleOut);
    };
  }, []);

  return null;
}

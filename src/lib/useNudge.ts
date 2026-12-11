import { useEffect, type RefObject } from "react";

/**
 * Jednorázové „šťouchnutí“ vodorovného pásu: když pás poprvé vjede do obrazovky,
 * karty se lehce posunou doleva a vrátí zpět. Naznačí, že se dá posouvat, ale nic neujede.
 * Respektuje nastavení „omezit pohyb“ v systému.
 */
export function useNudge(ref: RefObject<HTMLElement | null>, distance = 48) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      // jen když je co posouvat a uživatel ještě nic neposunul
      if (el.scrollWidth <= el.clientWidth + 8 || el.scrollLeft > 8) return;
      timer = setTimeout(() => {
        Array.from(el.children).forEach((child) =>
          (child as HTMLElement).animate?.(
            [{ transform: "translateX(0)" }, { transform: `translateX(-${distance}px)` }, { transform: "translateX(0)" }],
            { duration: 1100, easing: "cubic-bezier(0.45, 0, 0.25, 1)" },
          ),
        );
      }, 500);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); if (timer) clearTimeout(timer); };
  }, [ref, distance]);
}

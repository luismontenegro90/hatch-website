import Lenis from "lenis";
import "lenis/dist/lenis.css";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reduceMotion.matches) {
  let isActive = true;
  const lenis = new Lenis({
    duration: 1.08,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.92,
    touchMultiplier: 1,
  });

  const raf = (time) => {
    if (!isActive) {
      return;
    }

    lenis.raf(time);
    requestAnimationFrame(raf);
  };

  requestAnimationFrame(raf);

  reduceMotion.addEventListener("change", (event) => {
    if (event.matches) {
      isActive = false;
      lenis.destroy();
    }
  });
}

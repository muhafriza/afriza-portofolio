"use client";

import { useEffect } from "react";

export default function ParallaxController() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const sections = new Map();
    const collectTargets = () => {
      sections.clear();
      document.querySelectorAll("[data-parallax]").forEach((element) => {
        const section = element.closest("[data-parallax-section]");
        const speed = Number(element.getAttribute("data-parallax"));
        if (!section || !Number.isFinite(speed)) return;

        const targets = sections.get(section) ?? [];
        targets.push({
          element,
          speed,
          maxOffset: Number(element.getAttribute("data-parallax-max")) || 24,
        });
        sections.set(section, targets);
      });
    };
    collectTargets();

    if (sections.size === 0) return;

    const parallaxStrength = 2.5;
    let frameId = null;
    const updateParallax = () => {
      frameId = null;
      const viewportCenter = window.innerHeight / 2;

      sections.forEach((targets, section) => {
        const { top, bottom, height } = section.getBoundingClientRect();
        if (bottom <= 0 || top >= window.innerHeight) {
          targets.forEach(({ element }) => {
            element.style.transform = "";
          });
          return;
        }

        const distanceFromCenter = viewportCenter - (top + height / 2);
        targets.forEach(({ element, speed, maxOffset }) => {
          const offset = Math.max(
            -maxOffset,
            Math.min(maxOffset, distanceFromCenter * speed * parallaxStrength)
          );
          element.style.transform = `translate3d(0, ${offset}px, 0)`;
        });
      });
    };

    const scheduleUpdate = () => {
      if (frameId === null) frameId = window.requestAnimationFrame(updateParallax);
    };

    const observer = new MutationObserver(() => {
      collectTargets();
      scheduleUpdate();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      sections.forEach((targets) => {
        targets.forEach(({ element }) => {
          element.style.transform = "";
        });
      });
    };
  }, []);

  return null;
}

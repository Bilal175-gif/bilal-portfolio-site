"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

import { motion } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function MotionController() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const heroCharacters = gsap.utils.toArray<HTMLElement>("[data-hero-character]");
      const heroMeta = gsap.utils.toArray<HTMLElement>("[data-hero-meta]");

      if (reducedMotion) {
        gsap.set([...heroCharacters, ...heroMeta, ...gsap.utils.toArray<HTMLElement>("[data-reveal]")], {
          clearProps: "all",
          autoAlpha: 1,
        });
        return;
      }

      const entrance = gsap.timeline({ defaults: { ease: motion.ease } });

      if (heroCharacters.length) {
        entrance.fromTo(
          heroCharacters,
          { yPercent: 115, rotateX: -72, transformOrigin: "50% 100%" },
          {
            yPercent: 0,
            rotateX: 0,
            duration: 1.05,
            stagger: motion.stagger,
          }
        );
      }

      if (heroMeta.length) {
        entrance.fromTo(
          heroMeta,
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.06 },
          0.34
        );
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: motion.revealDistance },
          {
            autoAlpha: 1,
            y: 0,
            duration: motion.duration,
            ease: motion.ease,
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-type-drift]").forEach((element) => {
        gsap.fromTo(
          element,
          { xPercent: -3 },
          {
            xPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );
      });
    },
    { dependencies: [pathname], revertOnUpdate: true }
  );

  return null;
}

"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGSAPEntrance(
  containerRef: React.RefObject<HTMLElement | null>,
  selector: string,
  options?: { stagger?: number; delay?: number; y?: number }
) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        selector,
        { opacity: 0, y: options?.y ?? 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: options?.stagger ?? 0.1,
          delay: options?.delay ?? 0,
          ease: "power3.out",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);
}

export function useGSAPScrollReveal(
  containerRef: React.RefObject<HTMLElement | null>,
  selector: string,
  options?: { stagger?: number; y?: number; start?: string }
) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        selector,
        { opacity: 0, y: options?.y ?? 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: options?.stagger ?? 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: options?.start ?? "top 82%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);
}

export function useGSAPCountUp(
  containerRef: React.RefObject<HTMLElement | null>,
  selector: string
) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = gsap.utils.toArray<HTMLElement>(selector, containerRef.current ?? undefined);
      els.forEach((el) => {
        const raw = el.textContent ?? "";
        const suffix = raw.replace(/[\d.]/g, "");
        const target = parseFloat(raw) || 0;
        const proxy = { val: 0 };

        gsap.fromTo(
          proxy,
          { val: 0 },
          {
            val: target,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = Math.round(proxy.val) + suffix;
            },
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);
}

export { gsap, ScrollTrigger };

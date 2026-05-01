"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollBackground() {
  useEffect(() => {
    const sections = document.querySelectorAll("section, main > div, footer");
    const colors = [
      "#0A0A0A", // Hero — deep near-black
      "#0C0C10", // Features — subtle blue-tint
      "#0A0E0C", // Network — subtle green-tint
      "#0E0A0C", // Membership — subtle warm-tint
      "#0A0A0A", // Footer — match base
    ];

    let currentBaseColor = colors[0];

    sections.forEach((section, i) => {
      if (colors[i]) {
        ScrollTrigger.create({
          trigger: section,
          start: "top 80%",
          end: "bottom 20%",
          onEnter: () => {
            currentBaseColor = colors[i];
            gsap.to("body", {
              backgroundColor: currentBaseColor,
              duration: 2,
              ease: "sine.inOut",
            });
          },
          onEnterBack: () => {
            currentBaseColor = colors[i];
            gsap.to("body", {
              backgroundColor: currentBaseColor,
              duration: 2,
              ease: "sine.inOut",
            });
          },
        });
      }
    });

    let scrollTimeout: NodeJS.Timeout;

    // Create a ScrollTrigger to track global velocity via onUpdate
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const velocity = Math.abs(self.getVelocity());
        if (velocity > 100) {
          // Boost the current color slightly or shift to a vibrant tone
          gsap.to("body", {
            backgroundColor: gsap.utils.interpolate(currentBaseColor, "#1a1a2e", 0.3),
            duration: 0.3,
            ease: "power1.out",
            overwrite: "auto",
          });

          clearTimeout(scrollTimeout);
          scrollTimeout = setTimeout(() => {
            gsap.to("body", {
              backgroundColor: currentBaseColor,
              duration: 1.5,
              ease: "sine.inOut",
              overwrite: "auto",
            });
          }, 100);
        }
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return null;
}

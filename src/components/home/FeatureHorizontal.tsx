"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: "TITAN FORGE",
    description: "Premium Olympic-grade equipment for maximal output and structural integrity.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2000",
    number: "01",
    glowColor: "from-white/25"
  },
  {
    title: "SHARP EDGE",
    description: "Master-level grooming services for the ultimate finish and aesthetic precision.",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=2000",
    number: "02",
    glowColor: "from-cyan-400/40"
  },
  {
    title: "RECOVERY LAB",
    description: "Advanced bio-hacking and recovery protocols to optimize cellular health.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=2000",
    number: "03",
    glowColor: "from-violet-400/40"
  },
  {
    title: "ELITE COACHING",
    description: "Bespoke performance blueprints tailored to your unique biological signature.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=2000",
    number: "04",
    glowColor: "from-amber-400/40"
  }
];

export default function FeatureHorizontal() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    if (!section || !container) return;

    const totalWidth = container.scrollWidth - window.innerWidth;

    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      gsap.to(container, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${container.scrollWidth}`,
          invalidateOnRefresh: true,
        }
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-auto md:h-screen w-full overflow-x-hidden md:overflow-hidden bg-[#0A0A0A]">
      <div 
        ref={containerRef} 
        className="flex flex-col md:flex-row h-auto md:h-full w-full md:w-fit items-center px-6 md:px-[10vw] py-20 md:py-0 gap-12 md:gap-[10vw]"
      >
        {/* Large Intro Text */}
        <div className="flex-shrink-0 w-full md:w-[60vw] text-center md:text-left">
          <h2 className="font-playfair text-6xl md:text-[10vw] font-bold leading-none tracking-tighter text-white">
            THE <br />
            <span className="text-neutral-700">ELEMENTS</span> <br />
            OF POWER
          </h2>
        </div>

        {/* Feature Cards */}
        {features.map((feature, index) => (
          <div key={index} className="flex-shrink-0 w-full md:w-[45vw] h-[50vh] md:h-[65vh] relative group">
            {/* Ambient Glow (always slightly visible) */}
            <div className={cn(
              "absolute -inset-16 bg-radial to-transparent blur-3xl opacity-20 transition-all duration-700 group-hover:opacity-60 group-hover:blur-2xl group-hover:-inset-24 z-0",
              feature.glowColor
            )} />

            {/* Card Container */}
            <div className="relative z-10 h-full w-full rounded-2xl overflow-hidden border border-[#1F1F1F] transition-all duration-500 group-hover:border-white/15 group-hover:shadow-[0_0_60px_-10px_rgba(255,255,255,0.08)]"
              style={{ background: "linear-gradient(145deg, #161616, #0E0E0E)" }}
            >
              {/* Image */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 opacity-30 grayscale group-hover:opacity-50 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/50 to-transparent"></div>
              </div>

              {/* Top edge highlight */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-20"></div>
              
              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-10 md:p-16 space-y-6">
                <span className="text-[10px] font-bold tracking-[1em] text-neutral-500 uppercase">
                  Element / {feature.number}
                </span>
                <h3 className="font-playfair text-5xl md:text-7xl font-bold text-white tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                  {feature.title}
                </h3>
                <p className="text-neutral-400 max-w-xs text-sm uppercase tracking-widest leading-loose">
                  {feature.description}
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* End Placeholder */}
        <div className="flex-shrink-0 w-[20vw]"></div>
      </div>
    </section>
  );
}

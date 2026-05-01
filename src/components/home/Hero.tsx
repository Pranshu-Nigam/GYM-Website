"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.fromTo(
      titleRef.current,
      { y: 150, opacity: 0, skewY: 10 },
      { y: 0, opacity: 1, skewY: 0, duration: 2, delay: 0.5 }
    )
      .fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        "-=1.5"
      );

    // Clean scroll fade-out for hero content
    gsap.to(".hero-content", {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "30% top",
        scrub: true,
      },
      opacity: 0,
      y: -100,
      filter: "blur(30px)",
    });
  }, []);

  return (
    <section ref={containerRef} className="relative h-[100dvh] w-full flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Cinematic Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-105"
        >
          <source src="/coverr-drinking-water-5132-1080p.mp4" type="video/mp4" />
        </video>
        {/* Light cinematic overlay */}
        <div className="absolute inset-0 bg-[#0A0A0A]/40"></div>
        {/* Gradient vignette — lighter */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/50 via-transparent to-[#0A0A0A]"></div>
      </div>

      {/* Hero Content */}
      <div className="hero-content relative z-[100] w-full h-full flex flex-col items-center justify-center pt-24 md:pt-48 px-4 md:px-32 pointer-events-none">
        <div className="text-white flex flex-col items-center max-w-7xl">
          {/* Brand Mark - 3D depth enhanced */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotateX: 20 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ perspective: "1000px" }}
            className="flex items-center justify-center mb-6"
          >
            <div className="p-2">
              <motion.img 
                src="/images/logo.png" 
                alt="5TH ELEMENT Logo" 
                whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5 }}
                className="w-20 md:w-40 h-auto drop-shadow-[0_10px_30px_rgba(212,175,55,0.4)]" 
              />
            </div>
          </motion.div>

          {/* Pre-title */}
          <div className="flex items-center gap-4 md:gap-6 mb-6 md:mb-8 opacity-60">
            <div className="w-8 md:w-12 h-[1px] bg-white/40"></div>
            <span className="text-[8px] md:text-[9px] uppercase tracking-[0.6em] font-bold text-neutral-300">
              Fitness & Aesthetics
            </span>
            <div className="w-8 md:w-12 h-[1px] bg-white/40"></div>
          </div>

          {/* Main Logo Title */}
          <h1 
            ref={titleRef}
            className="select-none flex flex-col items-center"
          >
            {/* "5TH" — larger, bold, wide-tracked */}
            <span className="font-playfair text-[20vw] md:text-[14vw] font-bold tracking-[-0.02em] text-white leading-[0.85] drop-shadow-[0_0_80px_rgba(255,255,255,0.15)]">
              5TH
            </span>
            
            {/* Decorative divider */}
            <div className="flex items-center gap-4 my-2">
              <div className="w-12 md:w-24 h-[1px] bg-gradient-to-r from-transparent to-white/50"></div>
              <div className="size-1 md:size-1.5 bg-white/80 rotate-45"></div>
              <div className="w-12 md:w-24 h-[1px] bg-gradient-to-l from-transparent to-white/50"></div>
            </div>

            {/* "ELEMENT" — elegant, spaced out */}
            <span className="font-playfair text-[12vw] md:text-[8vw] font-bold tracking-[0.1em] md:tracking-[0.15em] text-white leading-[0.9] drop-shadow-[0_0_80px_rgba(255,255,255,0.15)]">
              ELEMENT
            </span>
          </h1>

          {/* Tagline */}
          <p className="mt-6 md:mt-8 text-[8px] md:text-[9px] uppercase tracking-[0.4em] md:tracking-[0.5em] text-neutral-400 font-bold">
            Where Strength Meets Style
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row justify-center items-center w-full gap-4 md:gap-6 mt-10 md:mt-14">
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 md:gap-6 pointer-events-auto w-full sm:w-auto">
              <button className="px-10 md:px-14 py-4 md:py-5 bg-white text-[#0A0A0A] font-bold text-[9px] md:text-[10px] uppercase tracking-[0.4em] hover:bg-neutral-200 transition-all duration-300 border border-white">
                Enter Club
              </button>
              <button className="px-10 md:px-14 py-4 md:py-5 border border-white/20 text-white font-bold text-[9px] md:text-[10px] uppercase tracking-[0.4em] hover:bg-white hover:text-[#0A0A0A] transition-all duration-300">
                Lab Blueprint
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute left-10 bottom-10 z-20 hidden lg:block">
        <p className="text-[8px] uppercase tracking-[1em] text-neutral-500 -rotate-90 origin-left">
          SCULPTING / THE / FUTURE
        </p>
      </div>
      <div className="absolute right-10 bottom-10 z-20 hidden lg:block">
        <p className="text-[8px] uppercase tracking-[1em] text-neutral-500 rotate-90 origin-right">
          5TH / ELEMENT / FITNESS
        </p>
      </div>
    </section>
  );
}

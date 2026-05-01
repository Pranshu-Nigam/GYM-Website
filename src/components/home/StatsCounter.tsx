"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 500, suffix: "+", label: "Active Members" },
  { value: 98, suffix: "%", label: "Retention Rate" },
  { value: 5, suffix: "+", label: "Expert Trainers" },
  { value: 12, suffix: "", label: "Years of Excellence" },
];

function AnimatedStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!ref.current) return;

    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: "top 85%",
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;

        const obj = { val: 0 };
        gsap.to(obj, {
          val: value,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            setDisplay(Math.round(obj.val));
          },
        });
      },
    });

    return () => trigger.kill();
  }, [value]);

  return (
    <div
      ref={ref}
      className="text-center p-6 md:p-12 border border-white/5 hover:bg-white/[0.02] transition-all duration-500"
    >
      <p className="font-playfair text-4xl md:text-7xl font-bold text-white tracking-tighter">
        {display.toLocaleString()}{suffix}
      </p>
      <p className="text-[9px] uppercase tracking-[0.5em] font-bold text-neutral-500 mt-4">
        {label}
      </p>
    </div>
  );
}

export default function StatsCounter() {
  return (
    <section className="relative min-h-[40vh] md:min-h-[60vh] flex items-center py-16 md:py-32 px-6 md:px-10 border-t border-b border-white/5 overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-60 md:opacity-70 scale-105"
        >
          <source src="/14170388_1280_720_25fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
          {stats.map((stat, i) => (
            <AnimatedStat key={i} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}

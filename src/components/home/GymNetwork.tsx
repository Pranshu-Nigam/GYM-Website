"use client";

import React, { forwardRef, useRef } from "react";
import { cn } from "@/lib/utils";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { Particles } from "@/components/magicui/particles";
import { 
  Dumbbell, 
  HeartPulse, 
  Zap, 
  Timer, 
  Trophy, 
  Target, 
  Activity 
} from "lucide-react";

const Circle = forwardRef<
  HTMLDivElement,
  { className?: string; children?: React.ReactNode }
>(({ className, children }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "z-10 flex size-16 items-center justify-center rounded-full border-2 border-white/10 bg-[#111111] p-4 shadow-[0_0_20px_-12px_rgba(255,255,255,0.2)] transition-all hover:scale-110 hover:border-white/20",
        className
      )}
    >
      {children}
    </div>
  );
});

Circle.displayName = "Circle";

export default function GymNetwork() {
  const containerRef = useRef<HTMLDivElement>(null);
  const div1Ref = useRef<HTMLDivElement>(null);
  const div2Ref = useRef<HTMLDivElement>(null);
  const div3Ref = useRef<HTMLDivElement>(null);
  const div4Ref = useRef<HTMLDivElement>(null);
  const div5Ref = useRef<HTMLDivElement>(null);
  const div6Ref = useRef<HTMLDivElement>(null);
  const div7Ref = useRef<HTMLDivElement>(null);

  const elements = [
    {
      icon: <Dumbbell className="size-5" />,
      title: "Strength & Power",
      impact: "Increases muscular density and explosive force.",
      provided: "Equipped with custom-forged Hammer Strength and Rogue precision iron.",
      glowColor: "from-red-500/20",
    },
    {
      icon: <HeartPulse className="size-5" />,
      title: "Metabolic Health",
      impact: "Optimizes VO2 Max and cardiovascular longevity.",
      provided: "Biometric-tracked cardio suites and integrated health monitoring.",
      glowColor: "from-blue-500/20",
    },
    {
      icon: <Zap className="size-5" />,
      title: "Peak Energy",
      impact: "Maximizes workout intensity and intra-set recovery.",
      provided: "In-house Nutrition Lab providing bespoke pre and post-workout fuel.",
      glowColor: "from-orange-500/20",
    },
    {
      icon: <Timer className="size-5" />,
      title: "Precision Protocol",
      impact: "Ensures maximum efficiency and time-to-result.",
      provided: "Science-based training blocks with data-driven rest management.",
      glowColor: "from-cyan-500/20",
    },
    {
      icon: <Trophy className="size-5" />,
      title: "Elite Achievement",
      impact: "Builds psychological resilience and competitive drive.",
      provided: "Seasonal performance challenges and global club benchmarking.",
      glowColor: "from-yellow-500/20",
    },
    {
      icon: <Target className="size-5" />,
      title: "Focused Form",
      impact: "Develops perfect biomechanics and mind-muscle connection.",
      provided: "AI-powered motion tracking and technical coaching by master trainers.",
      glowColor: "from-purple-500/20",
    },
  ];

  return (
    <div className="relative w-full py-16 md:py-32 bg-[#0A0A0A] overflow-hidden border-t border-[#1F1F1F]">
      <Particles
        className="absolute inset-0 z-0"
        quantity={100}
        ease={80}
        color="#ffffff"
        refresh
      />
      <div className="relative z-10 max-w-[1800px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left Panel: Ecosystem */}
          <div className="space-y-8 md:space-y-12">
            <div className="space-y-4 md:space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-8 h-[1px] bg-white/30"></div>
                <h2 className="text-[10px] uppercase tracking-[0.5em] font-bold text-neutral-500">The System</h2>
              </div>
              <p className="text-3xl md:text-6xl font-playfair font-bold text-white tracking-tight leading-[1.1]">
                Built to <span className="italic text-neutral-400">Transform</span><br />
                Every Element of You
              </p>
              <p className="text-neutral-500 text-xs md:text-sm uppercase tracking-widest leading-loose max-w-md">
                Six interconnected pillars working in harmony — each one engineered to elevate a different dimension of your performance.
              </p>
            </div>

            <div
              className="relative flex h-[400px] md:h-[600px] w-full items-center justify-center overflow-hidden rounded-3xl border border-[#1F1F1F] p-6 md:p-10"
              style={{ background: "radial-gradient(circle at center, #161616, #0A0A0A 70%)" }}
              ref={containerRef}
            >
              {/* Subtle center glow */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-32 md:w-64 h-32 md:h-64 bg-white/[0.03] rounded-full blur-2xl md:blur-3xl"></div>
              </div>
              <div className="flex size-full max-w-xs md:max-w-sm flex-col items-stretch justify-between gap-6 md:gap-10">
                <div className="flex flex-row items-center justify-between">
                  <Circle ref={div1Ref} className="size-12 md:size-16">
                    <Dumbbell className="text-white size-4 md:size-6" />
                  </Circle>
                  <Circle ref={div5Ref} className="size-12 md:size-16">
                    <HeartPulse className="text-white size-4 md:size-6" />
                  </Circle>
                </div>
                <div className="flex flex-row items-center justify-between">
                  <Circle ref={div2Ref} className="size-12 md:size-16">
                    <Zap className="text-white size-4 md:size-6" />
                  </Circle>
                  <Circle ref={div4Ref} className="size-14 md:size-20 border-white/20 bg-white/5">
                    <div className="text-center">
                      <span className="block font-playfair font-bold text-[10px] md:text-sm leading-tight text-white">5TH</span>
                      <span className="block text-[5px] md:text-[6px] uppercase tracking-[0.2em] font-black text-neutral-500">Element</span>
                    </div>
                  </Circle>
                  <Circle ref={div6Ref} className="size-12 md:size-16">
                    <Timer className="text-white size-4 md:size-6" />
                  </Circle>
                </div>
                <div className="flex flex-row items-center justify-between">
                  <Circle ref={div3Ref} className="size-12 md:size-16">
                    <Trophy className="text-white size-4 md:size-6" />
                  </Circle>
                  <Circle ref={div7Ref} className="size-12 md:size-16">
                    <Target className="text-white size-4 md:size-6" />
                  </Circle>
                </div>
              </div>

              <AnimatedBeam
                containerRef={containerRef}
                fromRef={div1Ref}
                toRef={div4Ref}
                curvature={-75}
                endXOffset={-40}
                duration={3}
                gradientStartColor="#ff4d4d"
                gradientStopColor="#ff0000"
              />
              <AnimatedBeam
                containerRef={containerRef}
                fromRef={div2Ref}
                toRef={div4Ref}
                endXOffset={-40}
                duration={3}
                delay={1}
                gradientStartColor="#ffaa40"
                gradientStopColor="#ff8c00"
              />
              <AnimatedBeam
                containerRef={containerRef}
                fromRef={div3Ref}
                toRef={div4Ref}
                curvature={75}
                endXOffset={-40}
                duration={3}
                delay={2}
                gradientStartColor="#ffff00"
                gradientStopColor="#ffd700"
              />
              <AnimatedBeam
                containerRef={containerRef}
                fromRef={div5Ref}
                toRef={div4Ref}
                curvature={-75}
                endXOffset={40}
                reverse
                duration={3}
                delay={0.5}
                gradientStartColor="#4d94ff"
                gradientStopColor="#0066ff"
              />
              <AnimatedBeam
                containerRef={containerRef}
                fromRef={div6Ref}
                toRef={div4Ref}
                reverse
                endXOffset={40}
                duration={3}
                delay={1.5}
                gradientStartColor="#4dffdb"
                gradientStopColor="#00ffcc"
              />
              <AnimatedBeam
                containerRef={containerRef}
                fromRef={div7Ref}
                toRef={div4Ref}
                curvature={75}
                endXOffset={40}
                reverse
                duration={3}
                delay={2.5}
                gradientStartColor="#c68cff"
                gradientStopColor="#9933ff"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
            {elements.map((el, i) => (
              <div key={i} className="relative group">
                {/* Ambient Glow */}
                <div className={cn(
                  "absolute -inset-8 bg-radial to-transparent blur-3xl opacity-15 transition-all duration-700 group-hover:opacity-60 group-hover:-inset-12 z-0",
                  el.glowColor
                )} />
                
                <div 
                  className="relative z-10 p-8 rounded-2xl border border-[#1F1F1F] backdrop-blur-xl space-y-6 transition-all duration-500 group-hover:border-white/15 group-hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.06)]"
                  style={{ background: "linear-gradient(160deg, #141414, #0D0D0D)" }}
                >
                  {/* Top edge highlight */}
                  <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent rounded-full"></div>
                  
                  <div className="flex items-center gap-5">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-white group-hover:bg-white group-hover:text-black transition-all duration-500 shadow-xl">
                      {el.icon}
                    </div>
                    <h3 className="font-black text-base md:text-lg uppercase tracking-[0.2em] text-white leading-tight">{el.title}</h3>
                  </div>
                  <div className="space-y-5">
                    <div className="pl-1">
                      <p className="text-[11px] uppercase tracking-[0.3em] font-black text-neutral-400 mb-2">Impact</p>
                      <p className="text-[15px] font-medium text-neutral-300 leading-relaxed">{el.impact}</p>
                    </div>
                    <div className="pl-1 pt-3">
                      <p className="text-[11px] uppercase tracking-[0.3em] font-black text-neutral-400 mb-2">Provision</p>
                      <p className="text-[15px] font-medium text-neutral-300 leading-relaxed">{el.provided}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

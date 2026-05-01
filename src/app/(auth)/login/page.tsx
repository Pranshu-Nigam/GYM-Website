"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { Mail, Lock, ArrowRight, Activity, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const formItemsRef = useRef<(HTMLDivElement | HTMLButtonElement | HTMLParagraphElement)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background parallax effect
      gsap.fromTo(
        ".bg-image",
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 0.6, duration: 2, ease: "power2.out" }
      );

      // Card entrance
      gsap.fromTo(
        cardRef.current,
        { y: 50, opacity: 0, backdropFilter: "blur(0px)" },
        { y: 0, opacity: 1, backdropFilter: "blur(24px)", duration: 1.2, delay: 0.5, ease: "power3.out" }
      );

      // Form items staggered entrance
      gsap.fromTo(
        formItemsRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, delay: 1, ease: "power2.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el: HTMLDivElement | HTMLButtonElement | HTMLHeadingElement | HTMLParagraphElement | null) => {
    if (el && !formItemsRef.current.includes(el)) {
      formItemsRef.current.push(el);
    }
  };

  return (
    <main ref={containerRef} className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0A0A0A] font-sans">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/gym-login-bg.png"
          alt="Gym Background"
          fill
          className="bg-image object-cover object-center opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 z-10">
        <Link href="/" className="font-playfair font-bold text-2xl tracking-tighter text-white">
          5TH <span className="text-neutral-500 uppercase">Element</span>
        </Link>
      </div>

      {/* Login Card */}
      <div 
        ref={cardRef}
        className="relative z-10 w-full max-w-[450px] mx-4 p-8 md:p-12 rounded-3xl border border-white/10 bg-white/[0.03] shadow-2xl overflow-hidden"
      >
        {/* Glow effect */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/5 blur-[100px] rounded-full" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-white/5 blur-[100px] rounded-full" />

        <div className="relative space-y-8">
          <div className="space-y-2 text-center md:text-left">
            <h1 ref={addToRefs} className="text-4xl font-playfair font-bold text-white tracking-tight">
              Welcome Back
            </h1>
            <p ref={addToRefs} className="text-neutral-400 text-sm tracking-wide uppercase font-bold">
              Unleash your 5th element
            </p>
          </div>

          <form className="space-y-6">
            <div ref={addToRefs} className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-500 ml-1">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-white transition-colors">
                  <Mail size={18} />
                </div>
                <input 
                  type="email" 
                  placeholder="name@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-neutral-600 focus:outline-none focus:border-white/20 focus:bg-white/10 transition-all"
                />
              </div>
            </div>

            <div ref={addToRefs} className="space-y-2">
              <div className="flex justify-between items-end px-1">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-500">
                  Password
                </label>
                <Link href="#" className="text-[9px] uppercase tracking-[0.1em] font-bold text-neutral-600 hover:text-white transition-colors">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-white transition-colors">
                  <Lock size={18} />
                </div>
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-neutral-600 focus:outline-none focus:border-white/20 focus:bg-white/10 transition-all"
                />
              </div>
            </div>

            <button 
              ref={addToRefs}
              className="w-full bg-white text-black font-bold text-[10px] uppercase tracking-[0.3em] py-5 rounded-xl flex items-center justify-center gap-2 hover:bg-neutral-200 transition-all active:scale-[0.98]"
            >
              Access Portal
              <ArrowRight size={14} className="mt-[-1px]" />
            </button>
          </form>

          <div ref={addToRefs} className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5"></div>
            </div>
            <div className="relative flex justify-center text-[9px] uppercase tracking-[0.2em] font-bold">
              <span className="bg-transparent px-4 text-neutral-600">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              ref={addToRefs}
              className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 rounded-xl py-3 text-white hover:bg-white/10 transition-all"
            >
              <Globe size={18} />
              <span className="text-[10px] uppercase tracking-[0.1em] font-bold">Google</span>
            </button>
            <button 
              ref={addToRefs}
              className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 rounded-xl py-3 text-white hover:bg-white/10 transition-all"
            >
              <Activity size={18} />
              <span className="text-[10px] uppercase tracking-[0.1em] font-bold">Github</span>
            </button>
          </div>

          <p ref={addToRefs} className="text-center text-neutral-500 text-[10px] uppercase tracking-[0.1em] font-bold">
            Don&apos;t have an account?{" "}
            <Link href="#" className="text-white hover:underline underline-offset-4">
              Join the Element
            </Link>
          </p>
        </div>
      </div>

    </main>
  );
}

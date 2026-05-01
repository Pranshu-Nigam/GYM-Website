"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Background change logic
      setScrolled(currentScrollY > 50);

      // Hide/Show logic
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setVisible(false); // Scrolling down
      } else {
        setVisible(true); // Scrolling up
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-700 px-6 md:px-10 py-6 md:py-8",
        scrolled ? "bg-black/60 backdrop-blur-xl py-3 md:py-4 border-b border-white/5" : "bg-transparent",
        visible ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <div className="max-w-[1800px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center gap-3">
            <div>
              <img 
                src="/images/logo.png" 
                alt="5TH ELEMENT Logo" 
                className="h-8 md:h-10 w-auto" 
              />
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8 text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-400">
            <Link href="#gym" className="hover:text-white transition-colors">Performance</Link>
            <Link href="#salon" className="hover:text-white transition-colors">Aesthetics</Link>
            <Link href="#membership" className="hover:text-white transition-colors">Lab</Link>
          </div>
        </div>

        <div className="flex items-center gap-6 md:gap-8">
          <div className="hidden sm:flex items-center gap-4 md:gap-6">
            <Link href="/login">
              <Button variant="link" className="text-[10px] md:text-[12px] uppercase tracking-[0.4em] font-black text-white p-0 h-auto hover:text-neutral-400 transition-colors">
                Login
              </Button>
            </Link>
            <div className="w-8 md:w-12 h-[1px] bg-white/20"></div>
          </div>
          
          <button className="text-[10px] md:text-[12px] uppercase tracking-[0.4em] font-black text-white hover:text-neutral-400 transition-colors">
            Menu
          </button>
        </div>
      </div>
    </nav>
  );
}

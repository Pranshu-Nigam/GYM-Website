"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Particles } from "@/components/magicui/particles";

const testimonials = [
  {
    name: "DANIEL PARKS",
    role: "Titan Member · 2 Years",
    quote: "The 5th Element changed everything. I walked in 30 pounds overweight with zero confidence. Today I compete in powerlifting nationals. The coaching here isn't just training — it's a complete rewiring of your potential.",
    rating: 5,
    stat: "-30 LBS",
    statLabel: "Body Fat Lost",
  },
  {
    name: "PRIYA SHARMA",
    role: "Elite Member · 3 Years",
    quote: "I've trained at gyms across four countries. Nothing compares to the precision and atmosphere here. The recovery lab alone is worth the membership. Every session feels like an investment in a longer, sharper life.",
    rating: 5,
    stat: "+45%",
    statLabel: "Strength Gain",
  },
  {
    name: "JAMES COLE",
    role: "Citizen Member · 1 Year",
    quote: "Started as a complete beginner at 45. The trainers built a protocol specifically for my body and goals. In 12 months I've reversed a decade of damage. My doctor couldn't believe the bloodwork improvement.",
    rating: 5,
    stat: "12 MO",
    statLabel: "Total Transform",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-16 md:py-32 px-6 md:px-10 border-t border-white/5 overflow-hidden bg-[#0A0A0A]">
      <Particles
        className="absolute inset-0 z-0"
        quantity={80}
        ease={80}
        color="#ffffff"
        refresh
      />
      <div className="relative z-10 max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24 space-y-4">
          <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-neutral-500">
            Proven Results
          </p>
          <h2 className="font-playfair text-4xl md:text-7xl font-bold text-white tracking-tighter">
            MEMBER STORIES
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="group p-8 md:p-12 border border-white/5 hover:bg-white/[0.02] transition-all duration-500 flex flex-col justify-between"
            >
              {/* Stars */}
              <div>
                <div className="flex gap-1 mb-8">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      className="size-3 fill-white text-white"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-neutral-300 text-[15px] leading-relaxed mb-10 font-light italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Footer */}
              <div className="flex items-end justify-between pt-8 border-t border-white/5">
                <div>
                  <p className="font-black text-sm uppercase tracking-[0.2em] text-white">
                    {t.name}
                  </p>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-neutral-500 mt-1">
                    {t.role}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-playfair text-3xl font-bold text-white tracking-tighter">
                    {t.stat}
                  </p>
                  <p className="text-[8px] uppercase tracking-[0.3em] text-neutral-500">
                    {t.statLabel}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

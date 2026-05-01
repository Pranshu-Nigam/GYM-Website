"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import { Particles } from "@/components/magicui/particles";

type Duration = "monthly" | "3months" | "6months" | "yearly";

const durations: { key: Duration; label: string; badge?: string }[] = [
  { key: "monthly", label: "Monthly" },
  { key: "3months", label: "3 Months" },
  { key: "6months", label: "6 Months", badge: "Popular" },
  { key: "yearly", label: "Yearly", badge: "Best Value" },
];

const plans = [
  {
    name: "MALE",
    subtitle: "Individual Performance",
    prices: { monthly: 1499, "3months": 3499, "6months": 6499, yearly: 9999 },
    features: [
      "Full Gym Floor Access",
      "Premium Equipment Zone",
      "Locker & Shower Facility",
      "Cardio & Strength Areas",
      "Free Fitness Assessment",
    ],
    color: "from-white/20",
    borderHover: "group-hover:border-white/20",
  },
  {
    name: "FEMALE",
    subtitle: "Dedicated Wellness",
    prices: { monthly: 1099, "3months": 2999, "6months": 5499, yearly: 8999 },
    features: [
      "Full Gym Floor Access",
      "Women-Only Training Zone",
      "Locker & Shower Facility",
      "Cardio & Strength Areas",
      "Free Fitness Assessment",
    ],
    color: "from-rose-400/30",
    borderHover: "group-hover:border-rose-400/20",
  },
  {
    name: "COUPLES",
    subtitle: "Train Together. Grow Together.",
    prices: { monthly: 1799, "3months": 4999, "6months": 9999, yearly: 17999 },
    features: [
      "Full Gym Access for Two",
      "Joint Training Sessions",
      "Shared Locker Benefits",
      "Priority Equipment Booking",
      "Free Dual Assessment",
      "Partner Workout Programs",
    ],
    featured: true,
    color: "from-amber-400/30",
    borderHover: "group-hover:border-amber-400/20",
  },
];

function formatPrice(price: number) {
  return price.toLocaleString("en-IN");
}

function getSavings(plan: typeof plans[0], duration: Duration) {
  if (duration === "monthly") return null;
  const monthlyTotal =
    plan.prices.monthly *
    (duration === "3months" ? 3 : duration === "6months" ? 6 : 12);
  const actual = plan.prices[duration];
  const saved = monthlyTotal - actual;
  if (saved <= 0) return null;
  return saved;
}

export default function Membership() {
  const [activeDuration, setActiveDuration] = useState<Duration>("monthly");

  return (
    <section className="relative py-16 md:py-32 px-6 md:px-10 border-t border-[#1F1F1F] bg-[#0A0A0A] overflow-hidden">
      <Particles
        className="absolute inset-0 z-0"
        quantity={100}
        ease={80}
        color="#ffffff"
        refresh
      />
      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <div className="flex items-center justify-center gap-4">
            <div className="w-8 h-[1px] bg-white/30"></div>
            <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-neutral-500">
              Membership Plans
            </p>
            <div className="w-8 h-[1px] bg-white/30"></div>
          </div>
          <h2 className="font-playfair text-4xl md:text-7xl font-bold text-white tracking-tighter leading-tight">
            CHOOSE YOUR PATH
          </h2>
          <p className="text-neutral-500 text-xs md:text-sm uppercase tracking-widest max-w-lg mx-auto leading-loose">
            Flexible plans built for every ambition. No hidden fees. Cancel anytime.
          </p>
        </div>

        {/* Duration Selector */}
        <div className="flex justify-center mb-12 md:mb-20">
          <div className="inline-flex p-1 border border-[#1F1F1F] rounded-sm bg-[#111111] max-w-full overflow-x-auto">
            {durations.map((d) => (
              <button
                key={d.key}
                onClick={() => setActiveDuration(d.key)}
                className={cn(
                  "relative px-4 md:px-6 py-2.5 md:py-3 text-[8px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] font-bold transition-all duration-300 whitespace-nowrap",
                  activeDuration === d.key
                    ? "bg-white text-[#0A0A0A]"
                    : "text-neutral-500 hover:text-white"
                )}
              >
                {d.label}
                {d.badge && activeDuration === d.key && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[7px] uppercase tracking-[0.2em] font-black bg-amber-400 text-black px-2 py-0.5 whitespace-nowrap">
                    {d.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => {
            const savings = getSavings(plan, activeDuration);
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                className={cn(
                  "group relative flex flex-col transition-all duration-500",
                  plan.featured && "md:scale-105 md:z-10"
                )}
              >
                {/* Ambient Glow */}
                <div
                  className={cn(
                    "absolute -inset-6 bg-radial to-transparent blur-3xl opacity-0 transition-all duration-700 group-hover:opacity-40 z-0",
                    plan.color
                  )}
                />

                <div
                  className={cn(
                    "relative z-10 flex flex-col flex-1 p-8 md:p-14 border border-[#1F1F1F] transition-all duration-500",
                    plan.borderHover,
                    plan.featured
                      ? "bg-white text-[#0A0A0A]"
                      : ""
                  )}
                  style={
                    !plan.featured
                      ? { background: "linear-gradient(160deg, #131313, #0B0B0B)" }
                      : undefined
                  }
                >
                  {/* Top edge light */}
                  {!plan.featured && (
                    <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent"></div>
                  )}

                  {/* Featured badge */}
                  {plan.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="bg-[#0A0A0A] text-white text-[8px] uppercase tracking-[0.4em] font-black px-6 py-2 border border-[#1F1F1F]">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <p className={cn(
                    "text-[10px] md:text-[11px] uppercase tracking-[0.5em] font-black mb-2",
                    plan.featured ? "text-[#0A0A0A]" : "text-white"
                  )}>
                    {plan.name}
                  </p>
                  <p className={cn(
                    "text-[10px] md:text-[11px] uppercase tracking-[0.2em] mb-6 md:mb-8",
                    plan.featured ? "text-neutral-600" : "text-neutral-500"
                  )}>
                    {plan.subtitle}
                  </p>

                  {/* Price */}
                  <div className="mb-2">
                    <div className="flex items-start gap-1">
                      <span className="text-lg font-bold mt-2 md:mt-3">₹</span>
                      <span className="text-6xl md:text-8xl font-playfair font-bold tracking-tighter leading-none">
                        {formatPrice(plan.prices[activeDuration])}
                      </span>
                    </div>
                    <p className={cn(
                      "text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold mt-2",
                      plan.featured ? "text-neutral-500" : "text-neutral-600"
                    )}>
                      {activeDuration === "monthly"
                        ? "Per Month"
                        : activeDuration === "3months"
                        ? "For 3 Months"
                        : activeDuration === "6months"
                        ? "For 6 Months"
                        : "Per Year"}
                    </p>
                  </div>

                  {/* Savings */}
                  {savings && (
                    <p className={cn(
                      "text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-black mb-6",
                      plan.featured ? "text-emerald-600" : "text-emerald-400"
                    )}>
                      You save ₹{formatPrice(savings)}
                    </p>
                  )}

                  {/* Divider */}
                  <div className={cn(
                    "w-full h-[1px] my-6 md:my-8",
                    plan.featured ? "bg-neutral-200" : "bg-white/5"
                  )}></div>

                  {/* Features */}
                  <ul className="space-y-4 mb-8 md:mb-12 flex-1">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-3">
                        <Check className={cn(
                          "size-3.5 flex-shrink-0",
                          plan.featured ? "text-[#0A0A0A]" : "text-neutral-500"
                        )} />
                        <span className={cn(
                          "text-[10px] md:text-[11px] uppercase tracking-[0.15em] font-bold",
                          plan.featured ? "text-neutral-700" : "text-neutral-400"
                        )}>
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <InteractiveHoverButton
                    variant={plan.featured ? "light" : "dark"}
                    className={cn(
                      "w-full py-4 md:py-5 text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-300",
                      plan.featured
                        ? "bg-[#0A0A0A] text-white border-[#1F1F1F]"
                        : "bg-white text-[#0A0A0A] border-neutral-200"
                    )}
                  >
                    Join Now
                  </InteractiveHoverButton>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="mt-20 text-center space-y-4">
          <p className="text-neutral-500 text-sm uppercase tracking-widest">
            Need a custom plan? Talk to our team
          </p>
          <a
            href="tel:+918299778851"
            className="inline-flex items-center gap-3 text-white text-[11px] uppercase tracking-[0.3em] font-bold border border-[#1F1F1F] px-8 py-4 hover:bg-white hover:text-[#0A0A0A] transition-all duration-300"
          >
            Call +91 82997 78851
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Particles } from "@/components/magicui/particles";

const schedule = [
  { time: "06:00", mon: "HIIT BLAZE", tue: "POWER LIFT", wed: "HIIT BLAZE", thu: "POWER LIFT", fri: "HIIT BLAZE", sat: "OPEN GYM", sun: "—" },
  { time: "08:00", mon: "YOGA FLOW", tue: "COMBAT FIT", wed: "YOGA FLOW", thu: "COMBAT FIT", fri: "YOGA FLOW", sat: "COMBAT FIT", sun: "YOGA FLOW" },
  { time: "10:00", mon: "STRENGTH LAB", tue: "MOBILITY", wed: "STRENGTH LAB", thu: "MOBILITY", fri: "STRENGTH LAB", sat: "RECOVERY", sun: "—" },
  { time: "12:00", mon: "EXPRESS BURN", tue: "EXPRESS BURN", wed: "EXPRESS BURN", thu: "EXPRESS BURN", fri: "EXPRESS BURN", sat: "—", sun: "—" },
  { time: "17:00", mon: "POWER LIFT", tue: "HIIT BLAZE", wed: "COMBAT FIT", thu: "HIIT BLAZE", fri: "POWER LIFT", sat: "—", sun: "—" },
  { time: "19:00", mon: "COMBAT FIT", tue: "STRENGTH LAB", wed: "POWER LIFT", thu: "STRENGTH LAB", fri: "COMBAT FIT", sat: "—", sun: "—" },
  { time: "21:00", mon: "YOGA FLOW", tue: "RECOVERY", wed: "YOGA FLOW", thu: "RECOVERY", fri: "—", sat: "—", sun: "—" },
];

const days = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
const dayLabels = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

const classColors: Record<string, string> = {
  "HIIT BLAZE": "text-orange-400 border-orange-400/20 bg-orange-400/5",
  "POWER LIFT": "text-red-400 border-red-400/20 bg-red-400/5",
  "YOGA FLOW": "text-emerald-400 border-emerald-400/20 bg-emerald-400/5",
  "COMBAT FIT": "text-blue-400 border-blue-400/20 bg-blue-400/5",
  "STRENGTH LAB": "text-violet-400 border-violet-400/20 bg-violet-400/5",
  "EXPRESS BURN": "text-yellow-400 border-yellow-400/20 bg-yellow-400/5",
  "MOBILITY": "text-cyan-400 border-cyan-400/20 bg-cyan-400/5",
  "RECOVERY": "text-pink-400 border-pink-400/20 bg-pink-400/5",
  "OPEN GYM": "text-neutral-400 border-neutral-400/20 bg-neutral-400/5",
};

export default function ClassSchedule() {
  return (
    <section className="relative py-16 md:py-32 px-6 md:px-10 border-t border-white/5 bg-[#0A0A0A] overflow-hidden">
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
            Weekly Protocol
          </p>
          <h2 className="font-playfair text-4xl md:text-7xl font-bold text-white tracking-tighter">
            CLASS SCHEDULE
          </h2>
          <p className="text-neutral-500 text-xs md:text-sm uppercase tracking-widest max-w-xl mx-auto leading-loose">
            Precision-engineered training blocks designed for maximum adaptation.
          </p>
        </div>

        {/* Schedule Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="overflow-x-auto"
        >
          <table className="w-full min-w-[900px] border-collapse">
            <thead>
              <tr>
                <th className="p-4 text-left text-[9px] uppercase tracking-[0.5em] font-bold text-neutral-600 border-b border-white/5 w-20">
                  Time
                </th>
                {dayLabels.map((day) => (
                  <th
                    key={day}
                    className="p-4 text-center text-[9px] uppercase tracking-[0.5em] font-bold text-neutral-400 border-b border-white/5"
                  >
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {schedule.map((row, i) => (
                <tr
                  key={i}
                  className="group hover:bg-white/[0.02] transition-colors"
                >
                  <td className="p-4 text-[11px] font-bold text-neutral-500 tracking-widest border-b border-white/5">
                    {row.time}
                  </td>
                  {days.map((day) => {
                    const cls = row[day];
                    const colorClass = classColors[cls] || "text-neutral-600";
                    return (
                      <td
                        key={day}
                        className="p-3 text-center border-b border-white/5"
                      >
                        {cls !== "—" ? (
                          <span
                            className={`inline-block px-3 py-2 text-[8px] uppercase tracking-[0.2em] font-black rounded-sm border ${colorClass} transition-all duration-300 hover:scale-105 cursor-default`}
                          >
                            {cls}
                          </span>
                        ) : (
                          <span className="text-neutral-800 text-[10px]">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Class Legend */}
        <div className="mt-16 flex flex-wrap justify-center gap-6">
          {Object.entries(classColors).map(([name, color]) => (
            <div
              key={name}
              className={`flex items-center gap-2 px-4 py-2 border rounded-sm ${color}`}
            >
              <span className="text-[8px] uppercase tracking-[0.2em] font-black">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

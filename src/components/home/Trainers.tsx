"use client";

import { motion } from "framer-motion";

const trainers = [
  {
    name: "ALEX TITAN",
    role: "Strength & Conditioning",
    specialty: "Olympic Lifting · Powerlifting",
    experience: "12+ Years",
    certifications: "CSCS · USAW · FMS",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "SARAH VOSS",
    role: "Performance Nutrition",
    specialty: "Macro Programming · Recovery",
    experience: "9+ Years",
    certifications: "RD · ISSN · Precision Nutrition",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "MARCUS STEEL",
    role: "Combat & HIIT",
    specialty: "Boxing · MMA · Metabolic Training",
    experience: "15+ Years",
    certifications: "ACE · NASM · Krav Maga L3",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "NINA BLAZE",
    role: "Mobility & Recovery",
    specialty: "Yoga · Pilates · Fascial Release",
    experience: "10+ Years",
    certifications: "RYT-500 · NASM-CES · FRC",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=600",
  },
];

export default function Trainers() {
  return (
    <section className="relative py-16 md:py-32 px-6 md:px-10 overflow-hidden border-t border-white/5">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-60 md:opacity-70 scale-105"
        >
          <source src="/5320001-hd_1920_1080_25fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24 space-y-4">
          <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-neutral-500">
            The Architects
          </p>
          <h2 className="font-playfair text-4xl md:text-7xl font-bold text-white tracking-tighter">
            ELITE COACHING STAFF
          </h2>
          <p className="text-neutral-500 text-xs md:text-sm uppercase tracking-widest max-w-xl mx-auto leading-loose">
            Hand-selected specialists who engineer peak human performance.
          </p>
        </div>

        {/* Trainer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1">
          {trainers.map((trainer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-[400px] md:h-[500px] overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>

                {/* Hover Info */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 space-y-4">
                  <div className="space-y-2">
                    <p className="text-[9px] uppercase tracking-[0.5em] font-bold text-neutral-400">
                      {trainer.role}
                    </p>
                    <h3 className="font-playfair text-2xl font-bold text-white tracking-tight">
                      {trainer.name}
                    </h3>
                  </div>

                  {/* Expandable Details */}
                  <div className="overflow-hidden max-h-0 group-hover:max-h-40 transition-all duration-700 space-y-3">
                    <div className="w-8 h-[1px] bg-white/30"></div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-300">
                      {trainer.specialty}
                    </p>
                    <div className="flex justify-between text-[9px] uppercase tracking-[0.3em] text-neutral-500">
                      <span>{trainer.experience}</span>
                      <span>{trainer.certifications}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

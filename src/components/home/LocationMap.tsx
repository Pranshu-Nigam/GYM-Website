"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function LocationMap() {
  return (
    <section className="relative py-16 md:py-32 px-6 md:px-10 bg-black">
      <div className="max-w-[1800px] mx-auto">
        <div className="flex flex-col items-center text-center mb-12 md:mb-20 space-y-4">
          <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-neutral-500">
            Find Us
          </p>
          <h2 className="font-playfair text-4xl md:text-7xl font-bold text-white tracking-tighter">
            THE LOCATION
          </h2>
        </div>

        <div className="relative w-full max-w-6xl mx-auto h-auto flex flex-col md:block group perspective-2000">
          {/* 3D Map Container */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ 
              opacity: 1, 
              y: 0,
              rotateX: typeof window !== 'undefined' && window.innerWidth > 768 ? 10 : 0 
            }}
            whileHover={{ rotateX: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="w-full aspect-[4/3] md:aspect-video border border-white/10 overflow-hidden rounded-sm shadow-2xl shadow-amber-500/5 relative"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1099.052822450849!2d80.2943316!3d26.4302043!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c470055c8b941%3A0xa30570381c35587e!2s5th.Element%20fitness%20club!5e0!3m2!1sen!2sin!4v1714577052000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ 
                border: 0, 
                filter: "grayscale(1) brightness(0.8) contrast(1.2)" 
              }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale contrast-125 brightness-90"
            />
            
            {/* Overlay for additional premium feel */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
            <div className="absolute inset-0 pointer-events-none border-[10px] md:border-[20px] border-black/20" />
          </motion.div>

          {/* Floating Address Card - Adaptive for Mobile */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="md:absolute static mt-6 md:mt-0 bottom-10 left-10 z-20 bg-black/80 backdrop-blur-xl border border-white/10 p-6 md:p-8 w-full md:max-w-xs"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 border border-amber-400/20 rounded-sm shrink-0">
                <MapPin className="size-4 text-amber-400" />
              </div>
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-widest font-bold text-amber-400">Barra Branch</p>
                <p className="text-white text-sm font-bold leading-relaxed">
                  5th Element Fitness Club
                </p>
                <p className="text-neutral-400 text-xs leading-relaxed">
                  E828, Barra 6 Rd, Barra World Bank, Kanpur, UP 208027
                </p>
                <a 
                  href="https://maps.app.goo.gl/eLdgoAqqWRcKtc7SA" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block pt-4 text-[9px] uppercase tracking-[0.3em] font-black text-white hover:text-amber-400 transition-colors"
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

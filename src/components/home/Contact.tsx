"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Globe, MessageCircle } from "lucide-react";
import { Particles } from "@/components/magicui/particles";

export default function Contact() {
  return (
    <section className="relative py-16 md:py-32 px-6 md:px-10 border-t border-white/5 bg-[#0A0A0A] overflow-hidden">
      <Particles
        className="absolute inset-0 z-0"
        quantity={100}
        ease={80}
        color="#ffffff"
        refresh
      />
      <div className="relative z-10 max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-12 md:space-y-16"
          >
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-neutral-500">
                Get In Touch
              </p>
              <h2 className="font-playfair text-4xl md:text-7xl font-bold text-white tracking-tighter">
                VISIT THE LAB
              </h2>
              <p className="text-neutral-500 text-xs md:text-sm uppercase tracking-widest max-w-lg leading-loose">
                Step inside and experience what elite performance feels like. Your first session is on us.
              </p>
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
              <div className="flex items-start gap-4">
                <div className="p-3 border border-white/10 rounded-sm shrink-0">
                  <MapPin className="size-4 text-white" />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] font-bold text-neutral-500 mb-2">Location</p>
                  <p className="text-neutral-300 text-xs md:text-sm leading-relaxed">
                    E828, Barra 6 Rd<br />
                    Barra World Bank, Barra<br />
                    Kanpur, Uttar Pradesh 208027
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 border border-white/10 rounded-sm shrink-0">
                  <Clock className="size-4 text-white" />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] font-bold text-neutral-500 mb-2">Hours</p>
                  <p className="text-neutral-300 text-xs md:text-sm leading-relaxed">
                    Mon – Fri: 5AM – 11PM<br />
                    Saturday: 6AM – 9PM<br />
                    Sunday: 7AM – 6PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 border border-white/10 rounded-sm shrink-0">
                  <Phone className="size-4 text-white" />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] font-bold text-neutral-500 mb-4">Inquiries</p>
                  <div className="space-y-4">
                    <a 
                      href="tel:+918299788516" 
                      className="block font-playfair text-2xl md:text-4xl italic text-white hover:text-amber-400 transition-all duration-300 tracking-tight"
                    >
                      +91 82997 88516
                    </a>
                    <a 
                      href="tel:+916393208934" 
                      className="block font-playfair text-2xl md:text-4xl italic text-white hover:text-amber-400 transition-all duration-300 tracking-tight"
                    >
                      +91 63932 08934
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 sm:col-span-2">
                <div className="p-3 border border-white/10 rounded-sm shrink-0">
                  <Mail className="size-4 text-white" />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] font-bold text-neutral-500 mb-4">Email</p>
                  <a 
                    href="mailto:abhishekkatiyar800@gmail.com" 
                    className="block font-playfair text-lg md:text-2xl italic text-white hover:text-amber-400 transition-all duration-300 tracking-tight break-all md:whitespace-nowrap"
                  >
                    abhishekkatiyar800@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/5thelementfitnessclub/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 md:p-5 border-2 border-amber-400/30 bg-amber-400/5 hover:bg-amber-400 hover:text-black transition-all duration-500 group"
              >
                <Globe className="size-5" />
                <span className="text-[10px] md:text-[12px] uppercase tracking-[0.4em] font-black">FOLLOW OUR JOURNEY</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <form className="space-y-6 p-6 md:p-12 border border-white/5 bg-white/[0.02]">
              <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-neutral-500 mb-8">
                Request a Free Trial
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[9px] uppercase tracking-[0.3em] font-bold text-neutral-500 mb-3">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-white/10 pb-3 text-white text-sm focus:outline-none focus:border-white/50 transition-colors placeholder:text-neutral-700"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-[9px] uppercase tracking-[0.3em] font-bold text-neutral-500 mb-3">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-white/10 pb-3 text-white text-sm focus:outline-none focus:border-white/50 transition-colors placeholder:text-neutral-700"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-[0.3em] font-bold text-neutral-500 mb-3">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full bg-transparent border-b border-white/10 pb-3 text-white text-sm focus:outline-none focus:border-white/50 transition-colors placeholder:text-neutral-700"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-[0.3em] font-bold text-neutral-500 mb-3">
                  Membership Interest
                </label>
                <select className="w-full bg-transparent border-b border-white/10 pb-3 text-neutral-400 text-sm focus:outline-none focus:border-white/50 transition-colors appearance-none">
                  <option value="" className="bg-[#111111]">Select a plan</option>
                  <option value="male" className="bg-[#111111]">Male — from ₹1,499/mo</option>
                  <option value="female" className="bg-[#111111]">Female — from ₹1,099/mo</option>
                  <option value="couples" className="bg-[#111111]">Couples — from ₹1,799/mo</option>
                </select>
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-[0.3em] font-bold text-neutral-500 mb-3">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-transparent border-b border-white/10 pb-3 text-white text-sm focus:outline-none focus:border-white/50 transition-colors resize-none placeholder:text-neutral-700"
                  placeholder="Tell us about your fitness goals..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-6 bg-white text-black font-bold text-[10px] uppercase tracking-[0.4em] hover:bg-neutral-200 transition-all mt-4"
              >
                Start Your Journey
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

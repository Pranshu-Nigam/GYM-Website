import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import Link from "next/link";
import FeatureHorizontal from "@/components/home/FeatureHorizontal";
import GymNetwork from "@/components/home/GymNetwork";
import ScrollBackground from "@/components/layout/ScrollBackground";
import Trainers from "@/components/home/Trainers";
import ClassSchedule from "@/components/home/ClassSchedule";
import Testimonials from "@/components/home/Testimonials";
import StatsCounter from "@/components/home/StatsCounter";
import Contact from "@/components/home/Contact";
import Membership from "@/components/home/Membership";
import LocationMap from "@/components/home/LocationMap";

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen text-white selection:bg-white selection:text-black antialiased transition-colors duration-1000">
      <ScrollBackground />
      <Navbar />
      <main className="flex-1">
        <Hero />

        {/* Dark spacer between video sections */}
        <div className="h-32 bg-[#0A0A0A]"></div>
        
        {/* Stats Counter with Video Background */}
        <StatsCounter />

        {/* Horizontal Feature Experience */}
        <FeatureHorizontal />

        {/* Connected Ecosystem Network */}
        <GymNetwork />

        {/* Elite Coaching Staff with Video Background */}
        <Trainers />

        {/* Weekly Class Schedule */}
        <ClassSchedule />

        {/* Membership Section */}
        <Membership />

        {/* Member Testimonials */}
        <Testimonials />

        {/* 3D Map Experience */}
        <LocationMap />

        {/* Contact & Free Trial */}
        <Contact />
      </main>

      <footer className="py-20 px-6 md:px-10 border-t border-white/5">
        <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="mb-8 block">
              <div>
                <img 
                  src="/images/logo.png" 
                  alt="5TH ELEMENT Logo" 
                  className="h-10 w-auto" 
                />
              </div>
            </Link>
            <p className="text-neutral-500 max-w-sm text-sm uppercase tracking-widest leading-loose">
              Defining the future of high-performance living. Based in the intersection of science and style.
            </p>
          </div>
          <div className="flex flex-col gap-6 text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-500">
            <p className="text-white mb-2">Connect</p>
            <a 
              href="https://www.instagram.com/5thelementfitnessclub/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-fit text-amber-400 font-black hover:text-white transition-colors tracking-[0.5em] border-b border-amber-400/30 pb-1"
            >
              INSTAGRAM
            </a>
          </div>
          <div className="flex flex-col gap-6 text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-500">
            <p className="text-white mb-2">Inquire</p>
            <a href="mailto:abhishekkatiyar800@gmail.com" className="font-playfair italic text-sm text-white hover:text-amber-400 transition-colors tracking-tight break-all">abhishekkatiyar800@gmail.com</a>
            <div className="flex flex-col gap-4 mt-2">
              <a href="tel:+918299788516" className="font-playfair italic text-lg text-white hover:text-amber-400 transition-colors tracking-tight">+91 82997 88516</a>
              <a href="tel:+916393208934" className="font-playfair italic text-lg text-white hover:text-amber-400 transition-colors tracking-tight">+91 63932 08934</a>
            </div>
          </div>
        </div>
        <div className="max-w-[1800px] mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[8px] uppercase tracking-[0.5em] text-neutral-700">
          <p>© 2026 5TH ELEMENT FITNESS CLUB</p>
          <p>CRAFTED WITH PRECISION</p>
        </div>
      </footer>
    </div>
  );
}


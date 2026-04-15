"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star, ChevronDown, CheckCircle2 } from "lucide-react";
import Hero3D from "@/components/Hero3D";
import { useRef } from "react";
import BookingForm from "@/components/BookingForm";
import FeaturedProjectsCarousel from "@/components/FeaturedProjectsCarousel";

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <div ref={containerRef} className="relative bg-[#FDFBF7] w-full overflow-hidden font-sans text-charcoal">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[100svh] w-full flex items-center justify-center pt-28 pb-10">
        <Hero3D />

        <div className="container relative z-10 mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography */}
          <div className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1 pt-8 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-block text-xs uppercase tracking-[0.2em] text-gold font-medium mb-6">
                Interior Architecture & Design
              </span>
              
              <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-heading font-light tracking-tight text-charcoal leading-[1.05] mb-8">
                Designing <br className="hidden md:block"/> 
                <span className="italic text-charcoal/80 font-serif">Spaces That</span> <br className="hidden md:block"/>
                Define Luxury.
              </h1>

              <p className="text-lg md:text-xl text-charcoal/60 font-light max-w-lg mb-12 leading-relaxed">
                Transforming your vision into timeless, elegant interiors. We create environments that reflect your personality and elevate your lifestyle with delicate precision.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                <Link
                  href="/projects"
                  className="group relative inline-flex items-center gap-4 text-sm uppercase tracking-widest font-medium text-charcoal"
                >
                  <span className="relative z-10 transition-colors group-hover:text-gold pb-1 border-b border-charcoal group-hover:border-gold">
                    View Portfolio
                  </span>
                  <ArrowRight size={16} className="text-charcoal group-hover:text-gold group-hover:translate-x-2 transition-all duration-300" />
                </Link>
                
                <Link
                  href="/#consultation"
                  className="bg-charcoal text-white px-8 py-3.5 text-xs uppercase tracking-[0.15em] hover:bg-gold transition-colors duration-500 ease-out"
                >
                  Book Consultation
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Hero Imagery */}
          <div className="lg:col-span-6 order-1 lg:order-2 w-full h-[50vh] lg:h-[75vh] relative flex justify-center lg:justify-end items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[500px] h-full rounded-t-full overflow-hidden border border-charcoal/5 p-2 bg-white/40 backdrop-blur-sm"
            >
              <div className="relative w-full h-full rounded-t-full overflow-hidden">
                <motion.div style={{ y: imageY }} className="absolute inset-0 h-[120%] -top-[10%]">
                  <Image
                    src="/assets/hero_bg.png"
                    alt="Luxury Interior Design"
                    fill
                    priority
                    className="object-cover"
                    quality={100}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </motion.div>
                {/* Soft overlay for elegance */}
                <div className="absolute inset-0 bg-[#FDFBF7]/10 mix-blend-overlay" />
              </div>
            </motion.div>
            
            {/* Floating Element */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
              className="absolute bottom-8 lg:-left-12 bg-white/80 backdrop-blur-md p-6 rounded-none shadow-[0_10px_40px_rgb(0,0,0,0.03)] border border-charcoal/5 max-w-[240px]"
            >
              <div className="flex gap-1 text-gold mb-3">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-sm text-charcoal font-medium font-serif italic mb-1">"Flawless execution & taste."</p>
              <p className="text-xs text-charcoal/50 uppercase tracking-widest">— Architectural Digest</p>
            </motion.div>
          </div>

        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-charcoal/40 z-10"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Scroll down</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-charcoal/0 via-charcoal/40 to-charcoal/0" />
        </motion.div>
      </section>

      {/* PHILOSOPHY SECTION */}
      <section className="py-24 lg:py-32 bg-white relative z-20">
        <div className="container mx-auto px-6 md:px-12">
          
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-gold font-medium mb-4">
              Our Philosophy
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-light tracking-tight text-charcoal leading-tight">
              The Art of <span className="italic font-serif">Refined Living</span>
            </h2>
          </div>

          <FeaturedProjectsCarousel 
            projects={[
              {
                id: 1,
                title: "Bespoke Furniture Sourcing",
                category: "Philosophy",
                description: "Our design philosophy merges minimal elegance with plush luxury. We embrace light, texture, and sophisticated proportion.",
                image: "/assets/living_room.png",
              },
              {
                id: 2,
                title: "Spatial Planning & Architecture",
                category: "Philosophy",
                description: "Crafting environments that aren't just seen, but deeply felt, with a collaborative process.",
                image: "/assets/homely-bedroom.jpeg",
              },
              {
                id: 3,
                title: "Custom Lighting Design",
                category: "Philosophy",
                description: "Illuminating spaces with a perfect balance of ambient and task lighting to create mood.",
                image: "/assets/luxury-villa.jpeg",
              },
              {
                id: 4,
                title: "Material & Texture Curation",
                category: "Philosophy",
                description: "Selecting premium materials that age gracefully and add tactile richness to your space.",
                image: "/assets/premium-house.jpeg",
              }
            ]} 
          />
        </div>
      </section>
      
      {/* CONSULTATION SECTION */}
      <section id="consultation" className="py-24 lg:py-32 bg-[#F9F7F3] relative z-20">
         <div className="container mx-auto px-6 md:px-12 flex flex-col items-center">
           
           <div className="text-center max-w-2xl mb-16">
             <h2 className="text-3xl md:text-5xl font-heading font-light tracking-tight text-charcoal mb-6">
                Ready to <span className="italic font-serif">Transform</span> Your Space?
             </h2>
             <p className="text-charcoal/60 text-lg font-light leading-relaxed">
               Schedule a consultation with our design experts and begin the journey to your dream interior. We take pride in a collaborative, detail-oriented process.
             </p>
           </div>
           
           <div className="w-full max-w-4xl bg-white shadow-[0_10px_50px_rgb(0,0,0,0.03)] border border-charcoal/5 p-4 lg:p-8 relative">
              <div className="absolute top-0 right-0 w-20 h-20 border-t border-r border-gold/30 -translate-y-4 translate-x-4 hidden md:block" />
              <div className="absolute bottom-0 left-0 w-20 h-20 border-b border-l border-gold/30 translate-y-4 -translate-x-4 hidden md:block" />
              <BookingForm />
           </div>
           
         </div>
      </section>

    </div>
  );
}

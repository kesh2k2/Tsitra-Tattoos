"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { Quote, ShieldCheck, Award, PencilLine } from "lucide-react";

export default function Artists() {
  const containerRef = useRef(null);
  
  return (
    <section 
      ref={containerRef}
      id="about" 
      className="py-32 bg-black text-white px-6 overflow-hidden font-sans"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading with Background Text */}
        <div className="relative mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-center uppercase tracking-tighter z-10 relative"
          >
            THE <span className="text-red-600">VISIONARY</span>
          </motion.h2>
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 text-[10rem] font-bold opacity-[0.03] select-none pointer-events-none hidden md:block">
            ARTIST
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Creative Image Composition */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-6 relative group"
          >
            {/* Decorative Frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-red-600/30 translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500 rounded-2xl"></div>
            
            <div className="relative h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <Image 
                src="/artist1.jpg" 
                alt="Lead Artist"
                fill
                className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-out"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              
              {/* Image Caption */}
              <div className="absolute bottom-8 left-8">
                <p className="text-red-500 font-bold tracking-[0.3em] text-xs uppercase mb-1">Founder / Master Artist</p>
                <h4 className="text-3xl font-bold uppercase italic">Supun Chamara</h4>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Professional Info */}
          <div className="lg:col-span-6 space-y-10">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Quote className="text-red-600 mb-6 opacity-50" size={48} />
              <h3 className="text-4xl font-bold leading-tight mb-6">
                Crafting <span className="underline decoration-red-600 underline-offset-8 text-red-600">Eternal Stories</span> Through Precision Art.
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                With over a decade of mastery in Sri Lanka’s tattoo scene, Sithum specializes in 
                <span className="text-white font-semibold"> Black & Grey Realism</span> and 
                <span className="text-white font-semibold"> Hyper-Detailed Script</span>. 
                Every stroke is an intentional dialogue between the artist and the skin’s canvas.
              </p>
            </motion.div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: <PencilLine size={20}/>, title: "Custom Design", desc: "100% original artwork for every client." },
                { icon: <ShieldCheck size={20}/>, title: "Medical Safety", desc: "Highest clinical hygiene standards." },
                { icon: <Award size={20}/>, title: "Master Craft", desc: "Award-winning detail & precision." },
                { icon: <PencilLine size={20}/>, title: "Fine Line", desc: "Specialized in minimalist mandalas." }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ y: -5 }}
                  className="p-5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all cursor-default"
                >
                  <div className="text-red-600 mb-3">{item.icon}</div>
                  <h5 className="font-bold text-sm mb-1 uppercase tracking-wider">{item.title}</h5>
                  <p className="text-gray-500 text-xs leading-snug">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <a href="#booking" className="inline-flex items-center gap-4 bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-full font-bold transition-all shadow-lg shadow-red-600/20 uppercase text-sm tracking-widest">
                Book a Consultation
                <Award size={18} />
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
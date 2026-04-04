"use client";

import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Artists from "./components/Artists";
import Gallery from "./components/Gallery";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
import PreLoader from "./components/PreLoader";

export default function Home() {
  
  // Sections reveal wenna use karana common animation settings
  const fadeInVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } 
    }
  };

  return (
    <main className="bg-black selection:bg-red-600/30 font-sans">
      {/* 1. Loader: Website eka load weddi TSITRA akuru reveal wena loader eka */}
      <PreLoader />

      {/* 2. Navigation bar */}
      <Navbar />
      
      {/* 3. HERO SECTION - Meka scroll animations walin thora kara (loading eka iwara unama kelinma penna) */}
      <section id="home" className="relative">
        <Hero />
      </section>

      {/* 4. ABOUT SECTION (ARTISTS) */}
      <motion.section 
        id="about"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInVariants}
      >
        <Artists />
      </motion.section>

      {/* 5. GALLERY SECTION */}
      <motion.section 
        id="gallery"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInVariants}
      >
        <Gallery />
      </motion.section>

      {/* 6. PRICING SECTION */}
      <motion.section 
        id="price"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInVariants}
      >
        <Pricing />
      </motion.section>

      {/* 7. FOOTER */}
      <Footer />
    </main>
  );
}
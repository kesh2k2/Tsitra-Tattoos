"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PreLoader() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const brandName = "TSITRA";

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 800); // 100% unama podi delay ekak reveal wenna
          return 100;
        }
        // Random speed ekakin loading wenna
        return prev + Math.floor(Math.random() * 5) + 1;
      });
    }, 60);
    return () => clearInterval(interval);
  }, []);

  // Progress eka anuwa akuru kiyak penna oneda kiyala calculate karanawa
  const charsToShow = Math.floor((progress / 100) * brandName.length);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%", 
            transition: { duration: 0.9, ease: [0.7, 0, 0.3, 1] } 
          }}
          className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center font-sans"
        >
          {/* Main Content Container */}
          <div className="relative flex flex-col items-center">
            
            {/* Animated Brand Name (Typewriter Effect based on Progress) */}
            <div className="flex mb-4">
              {brandName.split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0.1, y: 10 }}
                  animate={{ 
                    opacity: index < charsToShow ? 1 : 0.1,
                    y: index < charsToShow ? 0 : 10,
                    color: index < charsToShow ? "#dc2626" : "#ffffff" // Reveal weddi Red wenawa
                  }}
                  className="text-5xl md:text-7xl font-black tracking-tighter transition-all duration-300"
                >
                  {char}
                </motion.span>
              ))}
            </div>

            {/* Percentage Text - Discreet Look */}
            <div className="text-white/40 text-[10px] tracking-[0.6em] uppercase mb-8">
              EST. 2026 — LOADING {progress}%
            </div>

            {/* Minimalist Progress Bar */}
            <div className="w-64 h-[1px] bg-white/10 relative">
              <motion.div 
                className="absolute h-full bg-red-600 left-0 top-0 shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>

            {/* Background Decorative Text */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.03 }}
              className="absolute -bottom-20 whitespace-nowrap text-[12rem] font-black pointer-events-none select-none"
            >
              TATTOO ARTISTRY
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
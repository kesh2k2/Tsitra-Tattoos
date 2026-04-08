"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function PreLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // GIF එකේ duration එක 2.2s නිසා exact match වෙන්න මෙහෙම හදමු
    const duration = 2200; 
    const intervalTime = duration / 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) return prev + 1;
        clearInterval(timer);
        return 100;
      });
    }, intervalTime);

    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, duration + 400); // GIF එක ඉවර වෙලා පොඩි විරාමයක් දීලා exit වෙන්න

    return () => {
      clearInterval(timer);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%", 
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          // මෙතන BG එක Pure Black (#000000) කළා
          className="fixed inset-0 z-[9999] bg-[#000000] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Main Content */}
          <div className="relative flex flex-col items-center">
            
            {/* Logo GIF Section */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative w-56 h-56 md:w-72 md:h-72 mb-6"
            >
              <Image 
                src="/logo-animation.gif" 
                alt="Tsitra Tattoo Animation"
                fill
                unoptimized
                className="object-contain"
                priority
              />
            </motion.div>

            {/* Premium White Progress Bar */}
            <div className="relative">
              <div className="w-40 md:w-56 h-[1.5px] bg-white/5 relative overflow-hidden">
                <motion.div 
                  className="absolute left-0 top-0 h-full bg-white"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                  style={{ boxShadow: "0px 0px 8px rgba(255, 255, 255, 0.5)" }} // White glow එකක් එකතු කළා
                />
              </div>
            </div>

            {/* Percentage Indicator */}
            <motion.div 
              className="mt-4 flex flex-col items-center gap-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <span className="text-white/30 font-mono text-[9px] tracking-[0.4em] uppercase">
                Loading Mastery
              </span>
              <span className="text-white font-mono text-xs font-light">
                {progress}%
              </span>
            </motion.div>
          </div>

          {/* පිටුපසින් පෙනෙන ඉතා සියුම් Grain texture එක (Pro look එකක් දෙන්න) */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
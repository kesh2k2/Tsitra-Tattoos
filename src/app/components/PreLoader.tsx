"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PreLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCounter((prev) => (prev < 100 ? prev + 1 : 100));
    }, 25);

    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 4500); 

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
            clipPath: "inset(0 0 100% 0)", 
            transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden"
        >
          {/* 1. Full Screen Video Background */}
          <motion.div 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            // mix-blend-screen use karanne video eka background ekath ekka merge wenna
            className="absolute inset-0 w-full h-full z-0 mix-blend-screen"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              // 'object-cover' ensures it fills 100% width and height on any screen size
              className="w-full h-full object-cover shadow-2xl"
            >
              <source src="/logo-animation.mp4" type="video/mp4" />
            </video>
          </motion.div>

          {/* 2. Red Ambient Glow (Layered behind text, over video) */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.15)_0%,transparent_80%)] z-10 pointer-events-none" />

          {/* 3. Responsive UI Overlay */}
          <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-12 z-20">
            {/* Top Branding (Optional) */}
            <div className="flex justify-start">
               <span className="text-white/10 text-[10px] uppercase tracking-[1.5em] font-light">
                 Est. 2024
               </span>
            </div>

            {/* Bottom Section */}
            <div className="flex justify-between items-end w-full">
              <div className="flex flex-col gap-2">
                <div className="h-[1px] w-20 bg-red-600/50" />
                <span className="text-white/20 text-[9px] uppercase tracking-[0.5em] font-light">
                  System Initialized
                </span>
                <span className="text-white/70 text-[11px] md:text-[14px] uppercase tracking-[1.2em] font-bold">
                  Tsitra Tattoo
                </span>
              </div>

              <div className="flex flex-col items-end">
                 <motion.span 
                  className="text-red-600 font-mono text-5xl md:text-8xl font-black tracking-tighter leading-none"
                 >
                  {counter.toString().padStart(3, '0')}
                </motion.span>
                <span className="text-red-600/40 text-[10px] uppercase tracking-[0.3em] font-bold mt-2">
                  Percent Ready
                </span>
              </div>
            </div>
          </div>

          {/* 4. Luxury Grain Texture */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-30"></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
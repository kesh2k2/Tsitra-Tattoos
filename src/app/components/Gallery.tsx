"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

// මෙතනට ඔයාගේ පින්තූර වල නම් ඇතුළත් කරන්න
const tattooImages = [
  { id: 1, src: '/tattoos/ink1.jpg', title: 'Brave Wolf' },
  { id: 2, src: '/tattoos/ink2.jpg', title: 'Angy Lion' },
  { id: 3, src: '/tattoos/ink3.jpg', title: 'Tattoo Lover' },
  { id: 4, src: '/tattoos/ink4.jpg', title: 'Fine Line Script' },
  { id: 5, src: '/tattoos/ink5.jpg', title: 'Broken Broken' },
  { id: 6, src: '/tattoos/ink6.jpg', title: 'Traditional Ship' },
];

function Gallery() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  // මීළඟ පින්තූරය පෙන්වීමට
  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx + 1) % tattooImages.length);
    }
  };

  // කලින් පින්තූරය පෙන්වීමට
  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx - 1 + tattooImages.length) % tattooImages.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-black px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-jaini text-4xl md:text-5xl text-white mb-2 uppercase tracking-tighter">
              Our Portfolio
            </h2>
            <p className="font-italiana text-gray-400 italic tracking-widest">
              Precision in every needle stroke
            </p>
            <div className="w-20 h-1 bg-red-600 mx-auto mt-4"></div>
          </motion.div>
        </div>

        {/* Clean Square Grid - හැම පින්තූරයක්ම එකම ප්‍රමාණයට පේනවා */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tattooImages.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedIdx(index)}
              className="relative aspect-square group cursor-pointer overflow-hidden rounded-lg border border-white/10"
            >
              {/* Image with Grayscale to Color Effect */}
              <Image
                src={img.src}
                alt={img.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              
              {/* Overlay with Text Animation */}
              <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                <span className="font-jaini text-2xl text-white mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {img.title}
                </span>
                <span className="font-italiana text-xs text-red-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                  View Detail
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* --- LIGHTBOX MODAL --- */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
          >
            {/* Close Button */}
            <button 
              className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors z-[110]"
              onClick={() => setSelectedIdx(null)}
            >
              <X size={32} />
            </button>

            {/* Navigation Buttons */}
            <button 
              onClick={showPrev} 
              className="absolute left-4 md:left-8 p-2 text-white/30 hover:text-white transition-all z-[110]"
            >
              <ChevronLeft size={48} />
            </button>
            <button 
              onClick={showNext} 
              className="absolute right-4 md:right-8 p-2 text-white/30 hover:text-white transition-all z-[110]"
            >
              <ChevronRight size={48} />
            </button>

            {/* Lightbox Image Container */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl h-[80vh] flex flex-col items-center justify-center"
            >
              <div className="relative w-full h-full">
                <Image
                  src={tattooImages[selectedIdx].src}
                  alt="Full view"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="mt-4">
                <p className="font-jaini text-2xl md:text-3xl text-white tracking-widest uppercase">
                  {tattooImages[selectedIdx].title}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Gallery;
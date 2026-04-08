"use client";
import { Loader2 } from "lucide-react";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center">
      {/* Center Logo/Icon Animation */}
      <div className="relative flex items-center justify-center">
        {/* Outer Rotating Ring */}
        <div className="w-20 h-20 border-2 border-red-600/10 rounded-full border-t-red-600 animate-spin"></div>
        
        {/* Inner Static "T" Logo (Tsitra) */}
        <div className="absolute font-jaini text-3xl text-white tracking-tighter">
          T
        </div>
      </div>
      
      {/* Text Animation */}
      <div className="mt-8 flex flex-col items-center gap-2">
        <p className="text-[10px] text-gray-400 uppercase tracking-[0.6em] animate-pulse">
          TSITRA TATTOO STUDIO
        </p>
        <div className="h-[1px] w-12 bg-red-600/50"></div>
      </div>
    </div>
  );
}
"use client";

import { motion } from "framer-motion";
import { 
  FaInstagram, 
  FaFacebookF, 
  FaXTwitter, 
  FaYoutube,
  FaWhatsapp // WhatsApp icon eka add kala
} from "react-icons/fa6"; 

import { 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUpRight,
  Send,
  ShieldCheck,
  Clock
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Social links walata WhatsApp ekathu kala
  const socialLinks = [
    { Icon: FaInstagram, href: "#", label: "Instagram" },
    { Icon: FaFacebookF, href: "#", label: "Facebook" },
    { Icon: FaWhatsapp, href: "https://wa.me/94771234567", label: "WhatsApp" }, // Aluthin add kala
    { Icon: FaXTwitter, href: "#", label: "X (Twitter)" },
    { Icon: FaYoutube, href: "#", label: "Youtube" },
  ];

  return (
    // 'font-sans' use kala plain look ekak ganna
    <footer className="relative bg-black pt-20 border-t border-white/5 overflow-hidden font-sans">
      
      {/* 1. TOP MARQUEE ANIMATION */}
      <div className="absolute top-0 py-4 bg-red-600/10 border-y border-red-600/20 w-full overflow-hidden flex grayscale hover:grayscale-0 transition-all duration-500">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-20 items-center px-10"
        >
          {[...Array(10)].map((_, i) => (
            <span key={i} className="font-bold text-2xl text-red-600 uppercase tracking-[0.5em]">
              Stay Inked • Est 2026 • Tsitra Tattoos Studio • Master of Art • 
            </span>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-24 relative z-10">
        
        {/* 2. MAIN FOOTER CONTENT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl text-white tracking-tighter font-bold">
                SITHUM<span className="text-red-600">TATTOO</span>
              </h2>
              {/* Plain font apply kala (gray-400) */}
              <p className="text-gray-400 text-sm leading-relaxed">
                The premier tattoo destination in Sri Lanka. We blend traditional 
                craftsmanship with modern safety to create timeless body art. 
                Our studio is a sanctuary for self-expression.
              </p>
            </div>
            
            {/* Newsletter Input */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-[0.2em] text-red-500 font-bold">Join the Collective</h4>
              <div className="relative group">
                <input 
                  type="email" 
                  placeholder="Your Email Address" 
                  className="w-full bg-white/5 border border-white/10 rounded-none py-3 px-4 text-sm focus:border-red-600 outline-none transition-all text-white"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-red-500 transition-colors">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Column 2: Studio Process & Ethics */}
          <div>
            <h3 className="text-xl text-white mb-8 uppercase tracking-widest border-b border-white/10 pb-2 inline-block font-bold">
              Our Ethics
            </h3>
            <ul className="space-y-6 text-sm">
              <li className="flex gap-4 group">
                <ShieldCheck className="text-red-600 group-hover:scale-110 transition-transform" size={24} />
                <div>
                  <span className="block text-white font-medium">Sterile Excellence</span>
                  <span className="text-gray-500 text-xs uppercase tracking-tighter">Medical grade safety</span>
                </div>
              </li>
              <li className="flex gap-4 group">
                <Clock className="text-red-600 group-hover:scale-110 transition-transform" size={24} />
                <div>
                  <span className="block text-white font-medium">By Appointment Only</span>
                  <span className="text-gray-500 text-xs uppercase tracking-tighter">Private Studio Environment</span>
                </div>
              </li>
              <li className="flex gap-4 group">
                <div className="w-6 h-6 rounded-full border-2 border-red-600 flex items-center justify-center font-bold text-[10px] text-red-600">18</div>
                <div>
                  <span className="block text-white font-medium">Strictly 18+</span>
                  <span className="text-gray-500 text-xs uppercase tracking-tighter">Identification Required</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div>
            <h3 className="text-xl text-white mb-8 uppercase tracking-widest border-b border-white/10 pb-2 inline-block font-bold">
              Navigation
            </h3>
            <div className="grid grid-cols-1 gap-4 text-sm text-gray-400">
              {["The Artist", "Tattoo Gallery", "Aftercare Guide", "Studio Pricing", "Safety Protocol", "Booking Portal"].map((link) => (
                <a key={link} href="#" className="hover:text-red-500 transition-colors flex items-center group">
                  <span className="w-0 group-hover:w-4 overflow-hidden transition-all duration-300 text-red-600">—</span>
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Contact & Location */}
          <div>
            <h3 className="text-xl text-white mb-8 uppercase tracking-widest border-b border-white/10 pb-2 inline-block font-bold">
              Location
            </h3>
            <div className="space-y-6 text-sm text-gray-400">
              <div className="flex gap-4">
                <MapPin className="text-red-600 shrink-0" size={20} />
                <p>No. 122,Pamunuwa<br />Pilimatalawa</p>
              </div>
              <div className="flex gap-4">
                <Phone className="text-red-600 shrink-0" size={20} />
                <p>+94 81 223 4567<br />+94 77 123 4567</p>
              </div>
              
              {/* Social Media Icons with WhatsApp */}
              <div className="flex flex-wrap gap-3 pt-4">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    aria-label={social.label}
                    whileHover={{ scale: 1.1, backgroundColor: social.label === "WhatsApp" ? "#25D366" : "rgba(220, 38, 38, 1)", color: "#fff" }}
                    className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 transition-all text-gray-400"
                  >
                    <social.Icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* 3. SUB-FOOTER */}
        <div className="pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] select-none pointer-events-none">
            <h2 className="text-[12rem] font-bold leading-none tracking-tighter uppercase">PILIMATALAWA</h2>
          </div>

          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <p className="text-[10px] text-gray-600 uppercase tracking-[0.3em] mb-2">
                Designed & Developed by Kesh De Jayathunga
              </p>
              <p className="text-xs text-gray-500">
                © {currentYear} TSITRA TATTOO STUDIO. CRAFTED WITH PASSION IN SRI LANKA.
              </p>
            </div>

            <div className="flex gap-10 text-[10px] text-gray-600 uppercase tracking-widest">
              <a href="#" className="hover:text-white transition-colors underline decoration-red-900 underline-offset-4">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors underline decoration-red-900 underline-offset-4">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors underline decoration-red-900 underline-offset-4">Refund Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
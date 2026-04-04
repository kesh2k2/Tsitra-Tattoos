"use client"; // Required for the toggle state to work

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image'; // Added Image import

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'ABOUT US', href: '#about' },
    { name: 'GALLERY', href: '#gallery' },
    { name: 'PRICE', href: '#price' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-black/10 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        
        {/* LOGO SECTION - Updated with your logo.png */}
        <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
          <Image 
            src="/logo.png"          
            alt="Tsitra Tattoo Logo"
            width={120}               
            height={50}               
            className="object-contain" 
            priority                  
          />
        </Link>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-white/80 hover:text-white transition-colors duration-200 tracking-widest"
            >
              {link.name}
            </Link>
          ))}
          <Link 
            href="/login" 
            className="text-sm font-medium text-red-500 hover:text-red-400 transition-colors tracking-widest border border-red-500/30 px-4 py-1 rounded"
          >
            LOGIN
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {isOpen && (
        <div className="md:hidden bg-black/95 absolute top-20 left-0 w-full p-6 flex flex-col space-y-4 border-b border-white/10 animate-in fade-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-lg text-white/90 hover:text-white"
            >
              {link.name}
            </Link>
          ))}
          <Link 
            href="/login" 
            onClick={() => setIsOpen(false)}
            className="text-lg text-red-500 font-bold"
          >
            LOGIN
          </Link>
        </div>
      )}
    </nav>
  );
}
"use client";

import { useState } from 'react';
import { Menu, X, User as UserIcon, LogOut, Loader2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false); // Logout loader එක සඳහා state එක
  const { user, logout } = useAuth(); 

  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'ABOUT US', href: '#about' },
    { name: 'GALLERY', href: '#gallery' },
    { name: 'PRICE', href: '#price' },
  ];

  // Logout කිරීමේදී loader එක පෙන්වීමට නව function එකක්
  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        
        {/* LOGO SECTION */}
        <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
          <Image 
            src="/logo.png"          
            alt="Tsitra Tattoo Logo"
            width={100}               
            height={40}               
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
              className="text-xs font-medium text-white/70 hover:text-white transition-colors duration-200 tracking-[0.2em]"
            >
              {link.name}
            </Link>
          ))}

          {/* AUTH SECTION (Desktop) */}
          <div className="flex items-center gap-4 border-l border-white/10 pl-8">
            {user ? (
              <>
                <Link 
                  href="/profile" 
                  className="text-xs font-medium text-white/70 hover:text-white flex items-center gap-2 tracking-widest"
                >
                  <UserIcon size={16} /> PROFILE
                </Link>
                <button 
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="text-xs font-bold text-red-500 hover:text-red-400 flex items-center gap-2 tracking-widest transition-all disabled:opacity-50"
                >
                  {isLoggingOut ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <LogOut size={16} />
                  )}
                  {isLoggingOut ? 'EXITING...' : 'LOGOUT'}
                </button>
              </>
            ) : (
              <Link 
                href="/login" 
                className="text-xs font-bold text-white bg-red-600 hover:bg-red-700 px-6 py-2 rounded-full transition-all tracking-widest"
              >
                LOGIN
              </Link>
            )}
          </div>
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
        <div className="md:hidden bg-black/95 absolute top-20 left-0 w-full p-8 flex flex-col space-y-6 border-b border-white/10 animate-in fade-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-sm tracking-[0.3em] text-white/80 hover:text-white"
            >
              {link.name}
            </Link>
          ))}
          
          <div className="pt-6 border-t border-white/10 flex flex-col space-y-4">
            {user ? (
              <>
                <Link 
                  href="/profile" 
                  onClick={() => setIsOpen(false)}
                  className="text-sm tracking-[0.3em] text-white flex items-center gap-3"
                >
                  <UserIcon size={18} /> PROFILE
                </Link>
                <button 
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="text-sm tracking-[0.3em] text-red-500 flex items-center gap-3 font-bold disabled:opacity-50"
                >
                  {isLoggingOut ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <LogOut size={18} />
                  )}
                  {isLoggingOut ? 'EXITING...' : 'LOGOUT'}
                </button>
              </>
            ) : (
              <Link 
                href="/login" 
                onClick={() => setIsOpen(false)}
                className="text-sm tracking-[0.3em] text-red-500 font-extrabold"
              >
                LOGIN
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
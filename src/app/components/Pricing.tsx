"use client";

import { motion } from "framer-motion";
import { Check, ShieldCheck, Zap, Anchor, Crown, Info } from "lucide-react";

const pricingTiers = [
  {
    id: "tier-1",
    name: "The Essential",
    price: "80",
    icon: <Anchor className="text-red-500" />,
    description: "Ideal for walk-ins, small meaningful symbols, or minimalist scripts.",
    features: [
      "Consultation & Placement Advice",
      "Single Needle / Fine-line Work",
      "Medical-grade Sterilization",
      "Standard Aftercare Instructions",
      "Single Session (Under 45 mins)",
    ],
    cta: "Start Small",
    featured: false,
  },
  {
    id: "tier-2",
    name: "The Masterpiece",
    price: "350",
    icon: <Zap className="text-red-500" />,
    description: "Our signature tier. Bespoke custom designs built from your imagination.",
    features: [
      "1-on-1 Design Workshop",
      "Full Color or Realistic Shading",
      "Custom Digital Mockup",
      "Premium 'Ink-Lock' Aftercare Kit",
      "Priority Saturday Booking",
      "Multi-hour Dedicated Session",
    ],
    cta: "Claim Your Design",
    featured: true,
  },
  {
    id: "tier-3",
    name: "The Collector",
    price: "950",
    icon: <Crown className="text-red-500" />,
    description: "For the serious enthusiast. Large-scale storytelling across the skin.",
    features: [
      "Half-Sleeve or Full Chest Piece",
      "Lifetime Touch-up Guarantee",
      "Direct Line to Lead Artist",
      "Private Studio Session",
      "Professional Photography of Finish",
      "VIP Studio Merchandise",
    ],
    cta: "Begin the Journey",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-32 bg-black text-white overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-red-900/30 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-red-900/20 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-red-500 font-italiana uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            Transparent Value
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-jaini text-5xl md:text-7xl mb-6 tracking-tighter"
          >
            THE COST OF <span className="text-red-600">PERFECTION</span>
          </motion.h2>
          <div className="w-32 h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent mx-auto"></div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {pricingTiers.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              whileHover={{ y: -15 }}
              className={`relative flex flex-col p-10 rounded-3xl border transition-all duration-500 ${
                tier.featured 
                ? "bg-white/5 border-red-600/50 backdrop-blur-xl shadow-[0_20px_50px_rgba(220,38,38,0.15)] scale-105" 
                : "bg-neutral-900/40 border-white/10 hover:border-white/30"
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-red-600 text-white py-1 px-6 rounded-full text-xs font-bold uppercase tracking-widest animate-pulse">
                  Artist Selection
                </div>
              )}

              <div className="mb-8 p-3 w-fit rounded-2xl bg-white/5 border border-white/10">
                {tier.icon}
              </div>

              <h3 className="font-jaini text-3xl mb-4 uppercase tracking-tight">{tier.name}</h3>
              
              <div className="flex items-baseline mb-6 border-b border-white/5 pb-6">
                <span className="text-4xl font-bold text-white tracking-tighter">$</span>
                <span className="text-7xl font-bold text-white tracking-tighter">{tier.price}</span>
                <span className="text-neutral-500 ml-2 font-italiana">Starting at</span>
              </div>

              <p className="text-neutral-400 font-italiana leading-relaxed mb-8 text-sm h-12">
                {tier.description}
              </p>

              <ul className="space-y-5 mb-12 flex-grow">
                {tier.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center text-sm text-neutral-300 font-italiana group">
                    <span className="mr-3 p-1 rounded-full bg-red-600/10 group-hover:bg-red-600/30 transition-colors">
                      <Check size={12} className="text-red-500" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-5 rounded-xl font-jaini text-2xl tracking-widest transition-all duration-300 overflow-hidden group relative ${
                tier.featured 
                ? "bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-900/20" 
                : "bg-white text-black hover:bg-neutral-200"
              }`}>
                <span className="relative z-10">{tier.cta}</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Quality Guarantee Note */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-24 flex flex-col md:flex-row items-center justify-center gap-12 border-t border-white/5 pt-12"
        >
          <div className="flex items-center gap-4">
            <ShieldCheck className="text-red-600" size={40} />
            <div>
              <h4 className="font-jaini text-xl text-white">Sterile Environment</h4>
              <p className="text-xs text-neutral-500 font-italiana uppercase tracking-widest">Hospital grade safety</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Info className="text-red-600" size={40} />
            <div>
              <h4 className="font-jaini text-xl text-white">Ethical Sourcing</h4>
              <p className="text-xs text-neutral-500 font-italiana uppercase tracking-widest">Vegan Friendly Ink</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
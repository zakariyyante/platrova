"use client";

import { useState, useEffect } from "react";
import { Brand } from "@/app/data/brands";
import BrandCard from "./BrandCard";
import Image from "next/image";

interface MobileModalProps {
  brands: Brand[];
  gclid?: string;
}

export default function MobileModal({ brands, gclid }: MobileModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasMobileBrands = brands.some((b) => b.isMobile);
    if (gclid && hasMobileBrands) {
      setIsOpen(true);
      document.body.style.overflow = "hidden";
    }
    
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [gclid, brands]);

  if (!isOpen) return null;

  const mobileBrands = brands.filter((b) => b.isMobile);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-[#020205] overflow-y-auto animate-in fade-in duration-500">
      {/* Header */}
      <div className="sticky top-0 z-[110] bg-[#020205]/90 backdrop-blur-xl border-b border-white/5 p-6 flex items-center justify-between">
        <div className="relative w-32 h-8">
          <Image src="/logo.png" alt="Logo" fill className="object-contain" />
        </div>
        <button 
          onClick={() => {
            setIsOpen(false);
            document.body.style.overflow = "unset";
          }}
          className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white border border-white/10 transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="flex-1 p-6 space-y-12 pb-32">
        {/* Hero Section */}
        <div className="text-center pt-10">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[9px] font-black uppercase tracking-[0.3em] mb-6">
            Mobile Exclusive
          </div>
          <h2 className="text-4xl font-black text-white mb-4 tracking-tighter">
            APPS DE <br />
            <span className="logo-gradient-text">ELITE</span>
          </h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest leading-relaxed">
            Acesso imediato às plataformas com melhor performance mobile em Portugal.
          </p>
        </div>

        {/* Brands Grid */}
        <div className="space-y-8">
          {mobileBrands.map((brand, index) => (
            <BrandCard 
              key={brand.id} 
              brand={brand} 
              rank={index + 1} 
              gclid={gclid} 
            />
          ))}
        </div>

        {/* Compliance */}
        <div className="bg-white/5 rounded-[2rem] p-8 text-center border border-white/10">
          <div className="text-white font-black text-[10px] mb-4 uppercase tracking-[0.3em] flex items-center justify-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            18+ Investimento Responsável
          </div>
          <p className="text-slate-500 text-[9px] font-medium leading-relaxed uppercase tracking-widest">
            O INVESTIMENTO ENVOLVE RISCO. OPERE COM CONSCIÊNCIA. 
            LINHA VIDA: 1414.
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-black/40 border-t border-white/5 p-8 text-center">
        <p className="text-slate-700 text-[9px] font-black uppercase tracking-[0.4em]">
          © {new Date().getFullYear()} PLATROVA.COM
        </p>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import { Brand } from "@/app/data/brands";
import { track } from "@vercel/analytics";

interface BrandCardProps {
  brand: Brand;
  rank: number;
  gclid?: string;
}

declare global {
  interface Window {
    gtag_report_conversion?: (url?: string) => void;
  }
}

export default function BrandCard({ brand, rank, gclid }: BrandCardProps) {
  const buildUrl = (url: string, gclidValue?: string) => {
    if (!gclidValue) return url;
    return `${url}${gclidValue}`;
  };

  const finalUrl = buildUrl(brand.url, gclid);

  const handleCardClick = () => {
    track("Brand Click", { brand: brand.name });
    if (typeof window !== "undefined" && window.gtag_report_conversion) {
      window.gtag_report_conversion(finalUrl);
    }
    window.open(finalUrl, "_blank", "noopener,noreferrer");
  };

  const getRankBadge = (rank: number) => {
    if (rank > 3) return null;
    const colors = [
      "from-[#00d2ff] to-[#0080ff]",
      "from-[#9d50bb] to-[#6e228e]",
      "from-slate-400 to-slate-600"
    ];
    return (
      <div className={`absolute -top-4 -right-4 bg-gradient-to-br ${colors[rank-1]} text-white text-[10px] font-black px-4 py-2 rounded-full shadow-xl z-10 tracking-tighter uppercase`}>
        RANK #{rank}
      </div>
    );
  };

  return (
    <div 
      onClick={handleCardClick}
      className="relative tech-card-bg rounded-[2rem] p-8 cursor-pointer group hover:tech-glow transition-all duration-500 flex flex-col gap-8"
    >
      {getRankBadge(rank)}
      
      {/* Top Section: Logo & Rating */}
      <div className="flex justify-between items-start">
        <div className="relative w-32 h-12 bg-white/5 rounded-2xl p-3 flex items-center justify-center border border-white/5 group-hover:border-primary/20 transition-colors">
          <Image
            src={brand.logo}
            alt={brand.name}
            width={100}
            height={40}
            className="object-contain brightness-0 invert opacity-80 group-hover:opacity-100 transition-all"
          />
        </div>
        <div className="flex flex-col items-end">
          <div className="text-4xl font-black text-white tracking-tighter">{brand.rating.toFixed(1)}</div>
          <div className="text-[9px] text-primary font-bold uppercase tracking-[0.2em]">Score</div>
        </div>
      </div>

      {/* Middle Section: Bonus */}
      <div className="flex-1">
        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em] mb-3">Oferta Exclusiva</div>
        <div className="text-xl font-bold text-white leading-tight group-hover:text-primary transition-colors duration-300">
          {brand.bonus}
        </div>
      </div>

      {/* Bottom Section: CTA & Stats */}
      <div className="space-y-6">
        <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-widest border-t border-white/5 pt-6">
          <span>Verificado</span>
          <span>{brand.votes} Utilizadores</span>
        </div>
        
        <button className="w-full bg-white text-black hover:bg-primary hover:text-white font-black py-5 px-8 rounded-2xl uppercase tracking-[0.2em] text-xs transition-all duration-500 shimmer-btn">
          Aceder Agora
        </button>
      </div>
    </div>
  );
}

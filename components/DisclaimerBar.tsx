import Link from "next/link";

export default function DisclaimerBar() {
  return (
    <div className="bg-[#0a0a12] border-y border-white/5 py-6">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-8 text-center">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-lg border border-white/10">⚠️</div>
          <span className="text-white font-black text-xs uppercase tracking-[0.2em]">Apenas para maiores de 18 anos.</span>
        </div>
        <div className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.15em] leading-relaxed max-w-2xl">
          O investimento e o trading podem envolver riscos. Opere de forma responsável. 
          Visite <Link href="https://www.sicad.pt" className="text-primary hover:text-white transition-colors" target="_blank">SICAD.pt</Link> para apoio imediato. 
          Linha Vida: 1414 (Gratuita).
        </div>
      </div>
    </div>
  );
}

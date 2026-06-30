import Link from "next/link";

export default function AboutSection() {
  return (
    <section id="about" className="py-32 bg-[#020205]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Why Our Reviews Stand Out */}
          <div className="tech-card-bg rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -z-10 group-hover:bg-primary/10 transition-all" />
            
            <div className="text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-6">Expertise</div>
            <h2 className="text-4xl font-black mb-10 tracking-tighter text-white">
              COMO <span className="logo-gradient-text">AVALIAMOS</span>
            </h2>
            
            <ul className="space-y-6">
              {[
                "AUDITORIA DE SEGURANÇA E CRIPTOGRAFIA",
                "ANÁLISE DE LIQUIDEZ E VELOCIDADE",
                "VERIFICAÇÃO DE LICENÇAS INTERNACIONAIS",
                "TESTES DE UX E PERFORMANCE MOBILE",
                "COMPARAÇÃO DE SPREADS E TAXAS EM TEMPO REAL",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-slate-400 text-xs font-bold tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_10px_rgba(0,210,255,0.8)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Responsible Trading */}
          <div className="tech-card-bg rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl -z-10 group-hover:bg-secondary/10 transition-all" />
            
            <div className="text-secondary text-[10px] font-black uppercase tracking-[0.4em] mb-6">Responsabilidade</div>
            <h2 className="text-4xl font-black mb-10 tracking-tighter text-white">
              INVESTIMENTO <span className="text-secondary">CONSCIENTE</span>
            </h2>
            
            <p className="text-slate-500 text-sm font-medium mb-10 leading-relaxed uppercase tracking-widest">
              A PLATROVA PROMOVE O INVESTIMENTO RESPONSÁVEL. O TRADING E AS PLATAFORMAS DEVEM SER 
              ENCARADOS COM CAUTELA E CONHECIMENTO.
            </p>
            
            <div className="bg-black/40 rounded-3xl p-8 border border-white/5 space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Linha Vida (SICAD)</span>
                <span className="text-white font-black text-lg tracking-tighter">1414</span>
              </div>
              <div className="flex justify-between items-center border-t border-white/5 pt-6">
                <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Auto-Exclusão</span>
                <Link href="https://www.srij.turismodeportugal.pt" className="text-primary hover:underline text-[10px] font-black uppercase tracking-widest" target="_blank">SRIJ PORTAL</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

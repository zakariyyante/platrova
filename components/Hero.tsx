import Image from "next/image";

export default function Hero() {
  const year = new Date().getFullYear();

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,#1a1a3a_0%,#020205_100%)] -z-10" />
      <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[120px] -z-10 animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="container mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-[10px] font-bold uppercase tracking-[0.2em] mb-10">
          <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
          Portugal {year} • Guia Oficial de Plataformas
        </div>

        <h1 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.9] text-white">
          O FUTURO DAS <br />
          <span className="logo-gradient-text">PLATAFORMAS</span>
        </h1>

        <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto mb-16 font-medium leading-relaxed">
          Avaliamos as plataformas mais inovadoras de Portugal com foco em 
          segurança, performance e bónus exclusivos de nova geração.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              title: "NEXT-GEN TECH",
              icon: "🚀",
              desc: "Plataformas com tecnologia de ponta",
            },
            {
              title: "ULTRA SECURE",
              icon: "🛡️",
              desc: "Criptografia e licenças verificadas",
            },
            {
              title: "INSTANT PAY",
              icon: "⚡",
              desc: "Levantamentos em segundos",
            },
          ].map((badge) => (
            <div
              key={badge.title}
              className="group p-8 rounded-3xl tech-card-bg backdrop-blur-sm hover:translate-y-[-8px] transition-all duration-500"
            >
              <span className="text-4xl mb-6 block grayscale group-hover:grayscale-0 transition-all">{badge.icon}</span>
              <h3 className="font-black text-white mb-3 tracking-widest text-sm">{badge.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed uppercase tracking-wider">{badge.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

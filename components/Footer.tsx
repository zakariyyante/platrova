import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#020205] border-t border-white/5 pt-32 pb-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-24">
          <Link href="/" className="relative w-64 h-16 mb-10">
            <Image
              src="/logo.png"
              alt="Platrova Logo"
              fill
              className="object-contain"
            />
          </Link>
          <p className="text-slate-500 text-center max-w-3xl text-sm font-medium leading-relaxed uppercase tracking-widest">
            PLATROVA É O PORTAL LÍDER EM ANÁLISE DE PLATAFORMAS DIGITAIS EM PORTUGAL. 
            INOVAÇÃO, TRANSPARÊNCIA E SEGURANÇA SÃO OS NOSSOS PILARES.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-16 mb-24 border-y border-white/5 py-20">
          <div className="col-span-1">
            <h4 className="text-white font-black mb-8 uppercase tracking-[0.3em] text-[10px]">Navegação</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-slate-500 hover:text-primary text-xs font-bold uppercase tracking-widest transition-colors">Início</Link></li>
              <li><Link href="#brands" className="text-slate-500 hover:text-primary text-xs font-bold uppercase tracking-widest transition-colors">Marcas</Link></li>
              <li><Link href="#about" className="text-slate-500 hover:text-primary text-xs font-bold uppercase tracking-widest transition-colors">Sobre Nós</Link></li>
            </ul>
          </div>
          <div className="col-span-1">
            <h4 className="text-white font-black mb-8 uppercase tracking-[0.3em] text-[10px]">Legal</h4>
            <ul className="space-y-4">
              <li><Link href="/privacy" className="text-slate-500 hover:text-primary text-xs font-bold uppercase tracking-widest transition-colors">Privacidade</Link></li>
              <li><Link href="/terms" className="text-slate-500 hover:text-primary text-xs font-bold uppercase tracking-widest transition-colors">Termos</Link></li>
            </ul>
          </div>
          <div className="col-span-2">
            <h4 className="text-white font-black mb-8 uppercase tracking-[0.3em] text-[10px]">Aviso de 18+ e Afiliados</h4>
            <div className="space-y-6">
              <p className="text-slate-500 text-[10px] leading-relaxed uppercase tracking-widest font-medium">
                <span className="text-white font-black">AVISO 18+:</span> ESTE SITE É DESTINADO APENAS A ADULTOS COM 18 ANOS OU MAIS. O INVESTIMENTO E O TRADING ENVOLVEM RISCOS SIGNIFICATIVOS. OPERE DE FORMA RESPONSÁVEL.
              </p>
              <p className="text-slate-500 text-[10px] leading-relaxed uppercase tracking-widest font-medium">
                <span className="text-white font-black">DIVULGAÇÃO DE AFILIADOS:</span> A PLATROVA.COM É UM GUIA INDEPENDENTE. RECEBEMOS COMPENSAÇÃO DOS PARCEIROS QUE ANALISAMOS, O QUE PODE INFLUENCIAR A SUA POSIÇÃO NO SITE. ESTA COMPENSAÇÃO PERMITE-NOS MANTER O SITE GRATUITO PARA OS UTILIZADORES.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-12 mb-20 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700">
          <Image src="/18-plus.svg" alt="18+" width={40} height={40} className="brightness-0 invert" />
          <Image src="/srij.svg" alt="SRIJ" width={80} height={30} className="brightness-0 invert" />
          <Image src="/begambleaware.svg" alt="Responsabilidade" width={120} height={30} className="brightness-0 invert" />
          <Image src="/GamCare.svg" alt="Apoio" width={100} height={30} className="brightness-0 invert" />
          <Image src="/IBAS.svg" alt="IBAS" width={80} height={30} className="brightness-0 invert" />
        </div>

        <div className="text-center">
          <p className="text-slate-700 text-[10px] font-black uppercase tracking-[0.5em]">
            © {year} PLATROVA.COM • ALL RIGHTS RESERVED
          </p>
        </div>
      </div>
    </footer>
  );
}

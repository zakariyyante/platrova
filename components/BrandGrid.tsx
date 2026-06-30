import { Brand } from "@/app/data/brands";
import BrandCard from "./BrandCard";

interface BrandGridProps {
  brands: Brand[];
  gclid?: string;
}

export default function BrandGrid({ brands, gclid }: BrandGridProps) {
  return (
    <section id="brands" className="py-32 bg-[#020205] relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-10">
          <div className="max-w-3xl">
            <div className="text-primary text-xs font-black uppercase tracking-[0.4em] mb-4">Top Rated 2026</div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter text-white">
              PLATAFORMAS EM <br />
              <span className="logo-gradient-text">DESTAQUE</span>
            </h2>
            <p className="text-slate-500 text-lg font-medium max-w-xl">
              Seleção exclusiva das plataformas que lideram o mercado português em inovação, segurança e retorno.
            </p>
          </div>
          <div className="text-[10px] text-slate-400 font-black bg-white/5 px-6 py-3 rounded-full border border-white/10 uppercase tracking-widest">
            Última Atualização: {new Date().toLocaleDateString('pt-PT')}
          </div>
        </div>

        {/* Affiliate Disclosure */}
        <div className="mb-12 p-4 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] leading-relaxed text-center">
            Divulgação de Afiliado: Este site contém links de afiliados. Podemos receber uma comissão se clicar nestes links e efetuar uma compra ou registo, sem qualquer custo adicional para si. Isto ajuda a manter o nosso serviço gratuito e independente.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10">
          {brands.map((brand, index) => (
            <BrandCard 
              key={brand.id} 
              brand={brand} 
              rank={index + 1} 
              gclid={gclid}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="container mx-auto px-4 py-20 max-w-4xl">
        <h1 className="text-4xl font-black mb-8">Termos de Serviço</h1>
        <div className="prose prose-invert max-w-none space-y-6 text-slate-400">
          <p>
            Bem-vindo à Platrova.com!
          </p>
          <p>
            Estes termos e condições descrevem as regras e regulamentos para a utilização do Website da Platrova.com, localizado em platrova.com.
          </p>
          <p>
            Ao aceder a este website, assumimos que aceita estes termos e condições. Não continue a utilizar a Platrova.com se não concordar em aceitar todos os termos e condições indicados nesta página.
          </p>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Licença</h2>
          <p>
            Salvo indicação em contrário, a Platrova.com e/ou os seus licenciadores detêm os direitos de propriedade intelectual de todo o material na Platrova.com. 
            Todos os direitos de propriedade intelectual são reservados. Pode aceder a isto na Platrova.com para o seu uso pessoal, sujeito às restrições definidas nestes termos e condições.
          </p>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Não deve:</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Republicar material da Platrova.com</li>
            <li>Vender, alugar ou sublicenciar material da Platrova.com</li>
            <li>Reproduzir, duplicar ou copiar material da Platrova.com</li>
            <li>Redistribuir conteúdo da Platrova.com</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Isenção de Responsabilidade</h2>
          <p>
            Na medida máxima permitida pela lei aplicável, excluímos todas as representações, garantias e condições relativas ao nosso website e à utilização deste website. 
            Nada nesta isenção de responsabilidade irá:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Limitar ou excluir a nossa ou a sua responsabilidade por morte ou danos pessoais;</li>
            <li>Limitar ou excluir a nossa ou a sua responsabilidade por fraude ou representação fraudulenta;</li>
            <li>Limitar qualquer uma das nossas ou das suas responsabilidades de qualquer forma que não seja permitida pela lei aplicável.</li>
          </ul>
        </div>
      </div>
      <Footer />
    </main>
  );
}

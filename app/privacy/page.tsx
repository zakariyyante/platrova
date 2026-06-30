import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="container mx-auto px-4 py-20 max-w-4xl">
        <h1 className="text-4xl font-black mb-8">Política de Privacidade</h1>
        <div className="prose prose-invert max-w-none space-y-6 text-slate-400">
          <p>
            Na Platrova.com, acessível em platrova.com, uma das nossas principais prioridades é a privacidade dos nossos visitantes. 
            Este documento de Política de Privacidade contém tipos de informações que são recolhidas e registadas pela Platrova.com e como as utilizamos.
          </p>
          
          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Ficheiros de Log</h2>
          <p>
            A Platrova.com segue um procedimento padrão de utilização de ficheiros de log. Estes ficheiros registam os visitantes quando estes visitam websites. 
            Todas as empresas de alojamento fazem isto e uma parte da análise dos serviços de alojamento. 
            As informações recolhidas pelos ficheiros de log incluem endereços de protocolo de internet (IP), tipo de navegador, Fornecedor de Serviços de Internet (ISP), 
            carimbo de data e hora, páginas de referência/saída e, possivelmente, o número de cliques.
          </p>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Cookies e Web Beacons</h2>
          <p>
            Como qualquer outro website, a Platrova.com utiliza &quot;cookies&quot;. Estes cookies são utilizados para armazenar informações, incluindo as preferências dos visitantes, 
            e as páginas no website que o visitante acedeu ou visitou. As informações são utilizadas para otimizar a experiência dos utilizadores, 
            personalizando o conteúdo da nossa página web com base no tipo de navegador dos visitantes e/ou outras informações.
          </p>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Políticas de Privacidade de Terceiros</h2>
          <p>
            A Política de Privacidade da Platrova.com não se aplica a outros anunciantes ou websites. 
            Assim, aconselhamos que consulte as respetivas Políticas de Privacidade destes servidores de anúncios de terceiros para obter informações mais detalhadas. 
            Pode incluir as suas práticas e instruções sobre como auto-excluir certas opções.
          </p>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Consentimento</h2>
          <p>
            Ao utilizar o nosso website, concorda com a nossa Política de Privacidade e aceita os seus termos.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}

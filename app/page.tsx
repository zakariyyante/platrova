import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BrandGrid from "@/components/BrandGrid";
import DisclaimerBar from "@/components/DisclaimerBar";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import MobileModal from "@/components/MobileModal";
import { brands } from "@/app/data/brands";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams;
  const gclid = typeof params.gclid === 'string' ? params.gclid : undefined;

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <Hero />
      <BrandGrid brands={brands} gclid={gclid} />
      <DisclaimerBar />
      <AboutSection />
      <Footer />
      <MobileModal brands={brands} gclid={gclid} />
    </main>
  );
}

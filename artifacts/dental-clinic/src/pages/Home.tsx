import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import StatsBar from "@/components/home/StatsBar";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ServicesPreview from "@/components/home/ServicesPreview";
import TestimonialsMarquee from "@/components/home/TestimonialsMarquee";
import CtaBanner from "@/components/home/CtaBanner";

export default function Home() {
  return (
    <div className="min-h-[100dvh] flex flex-col w-full bg-background" data-testid="page-home">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <StatsBar />
        <WhyChooseUs />
        <ServicesPreview />
        <TestimonialsMarquee />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}

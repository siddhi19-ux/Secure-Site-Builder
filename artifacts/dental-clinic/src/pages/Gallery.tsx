import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BeforeAfterSlider from "@/components/gallery/BeforeAfterSlider";
import { motion } from "framer-motion";

export default function Gallery() {
  const cases = [
    {
      before: "https://picsum.photos/800/600?random=50",
      after: "https://picsum.photos/800/600?random=51",
      label: "Porcelain Veneers - Complete Smile Makeover"
    },
    {
      before: "https://picsum.photos/800/600?random=52",
      after: "https://picsum.photos/800/600?random=53",
      label: "Invisalign Treatment - 12 Months"
    },
    {
      before: "https://picsum.photos/800/600?random=54",
      after: "https://picsum.photos/800/600?random=55",
      label: "Laser Teeth Whitening - Single Session"
    },
    {
      before: "https://picsum.photos/800/600?random=56",
      after: "https://picsum.photos/800/600?random=57",
      label: "Dental Implants - Upper Arch Restoration"
    }
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col w-full bg-background" data-testid="page-gallery">
      <Header />
      <main className="flex-1 pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Transformation Gallery</h1>
            <p className="text-lg text-muted-foreground">
              See the difference premium dental care can make. Explore real patient transformations crafted by our expert team.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            {cases.map((c, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
              >
                <BeforeAfterSlider beforeImage={c.before} afterImage={c.after} label={c.label} />
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

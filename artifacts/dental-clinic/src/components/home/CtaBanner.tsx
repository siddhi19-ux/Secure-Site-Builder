import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function CtaBanner() {
  return (
    <section className="py-24 px-4 md:px-6 bg-background" data-testid="section-cta">
      <div className="container mx-auto">
        <div className="relative rounded-[40px] overflow-hidden">
          {/* Background image & overlay */}
          <div className="absolute inset-0">
            <img 
              src="https://picsum.photos/1200/400?random=30" 
              alt="Clinic environment" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-foreground/80 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-foreground/90" />
          </div>

          <div className="relative z-10 py-16 md:py-24 px-8 md:px-16 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl text-white">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight text-white">
                Ready to transform your smile?
              </h2>
              <p className="text-white/80 text-lg md:text-xl mb-0">
                Schedule your comprehensive consultation today and discover what premium dental care truly feels like.
              </p>
            </div>
            
            <div className="shrink-0 w-full md:w-auto">
              <Link href="/booking">
                <Button size="lg" className="w-full md:w-auto bg-white text-primary hover:bg-white/90 text-lg h-16 px-10 rounded-full shadow-2xl">
                  Schedule Your Visit
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

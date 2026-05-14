import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-background" data-testid="section-hero">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-primary/10 to-transparent rounded-bl-[100px] opacity-70" />
        <div className="absolute bottom-0 left-0 w-full h-[30%] bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Accepting New Patients
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
              Exceptional care.<br />
              <span className="text-primary">Unforgettable smiles.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
              Experience modern dentistry in a serene, luxurious environment. We combine advanced technology with a gentle touch to craft the smile you deserve.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/booking">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-md px-8 shadow-lg shadow-primary/20 h-14 group">
                  Book Appointment
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" size="lg" className="h-14 px-8 text-md group">
                  Explore Services
                  <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
            
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background overflow-hidden">
                    <img src={`https://picsum.photos/100/100?random=${i}`} alt={`Patient ${i}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center text-accent">
                  {"★".repeat(5)}
                </div>
                <span className="font-medium text-foreground">5.0</span>
                <span className="text-muted-foreground ml-1">from 500+ reviews</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block h-[600px]"
          >
            <div className="absolute inset-0 bg-primary/5 rounded-[40px] transform rotate-3" />
            <div className="absolute inset-0 bg-white rounded-[40px] shadow-2xl overflow-hidden">
              <img 
                src="https://picsum.photos/800/1200?random=10" 
                alt="Modern dental clinic interior" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating element */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -left-12 top-1/4 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent">
                ✓
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">Expert Team</p>
                <p className="text-xs text-muted-foreground">Board Certified</p>
              </div>
            </motion.div>
            
            {/* Floating element 2 */}
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -right-8 bottom-1/4 bg-white p-4 rounded-2xl shadow-xl"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="flex text-accent text-xs">{"★".repeat(5)}</div>
              </div>
              <p className="text-sm font-medium text-foreground max-w-[150px]">"The most painless visit I've ever had."</p>
              <p className="text-xs text-muted-foreground mt-2">— Sarah J.</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

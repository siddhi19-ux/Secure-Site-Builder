import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function ServicesPreview() {
  const services = [
    {
      title: "Cosmetic Dentistry",
      description: "Veneers, bonding, and total smile makeovers for a flawless appearance.",
      image: "https://picsum.photos/400/300?random=20"
    },
    {
      title: "Dental Implants",
      description: "Permanent, natural-looking tooth replacements that restore function and confidence.",
      image: "https://picsum.photos/400/300?random=21"
    },
    {
      title: "Teeth Whitening",
      description: "Professional laser whitening for a brilliantly bright smile in just one session.",
      image: "https://picsum.photos/400/300?random=22"
    },
    {
      title: "Invisalign",
      description: "Clear, comfortable aligners for perfectly straight teeth without traditional braces.",
      image: "https://picsum.photos/400/300?random=23"
    },
    {
      title: "General Care",
      description: "Comprehensive exams, cleanings, and preventative maintenance for long-term health.",
      image: "https://picsum.photos/400/300?random=24"
    },
    {
      title: "Restorative",
      description: "Advanced crowns, bridges, and fillings using aesthetic tooth-colored materials.",
      image: "https://picsum.photos/400/300?random=25"
    }
  ];

  return (
    <section className="py-24 bg-secondary/30" data-testid="section-services-preview">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-3">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground">Comprehensive care for every smile</h3>
          </div>
          <Link href="/services">
            <Button variant="outline" className="shrink-0 group">
              View All Services
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-[24px] overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="p-8">
                <h4 className="text-xl font-bold text-foreground mb-3">{service.title}</h4>
                <p className="text-muted-foreground mb-6 line-clamp-2">{service.description}</p>
                <div className="flex items-center text-primary font-medium text-sm">
                  Learn more <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

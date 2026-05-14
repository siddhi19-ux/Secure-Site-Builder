import { motion } from "framer-motion";

export default function TestimonialsMarquee() {
  const testimonials = [
    {
      name: "Eleanor R.",
      role: "Patient since 2021",
      content: "The most serene dental experience I've ever had. Dr. Chen is an absolute artist with veneers.",
      rating: 5
    },
    {
      name: "Marcus T.",
      role: "Patient since 2023",
      content: "I used to dread the dentist. Now I actually look forward to my appointments. The clinic feels like a spa.",
      rating: 5
    },
    {
      name: "Sophia L.",
      role: "Patient since 2019",
      content: "Immaculate attention to detail. The entire staff makes you feel like their most important patient.",
      rating: 5
    },
    {
      name: "James W.",
      role: "Patient since 2022",
      content: "My Invisalign journey was seamless. The technology they use is cutting edge and the results are incredible.",
      rating: 5
    },
    {
      name: "Olivia M.",
      role: "Patient since 2020",
      content: "Painless, efficient, and thoroughly professional. I recommend BrightSmile to all my colleagues.",
      rating: 5
    }
  ];

  // Duplicate for seamless loop
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-24 bg-background overflow-hidden flex flex-col items-center" data-testid="section-testimonials">
      <div className="text-center mb-16 px-4">
        <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-3">Patient Stories</h2>
        <h3 className="text-3xl md:text-4xl font-bold text-foreground">Don't just take our word for it</h3>
      </div>

      <div className="relative w-full max-w-[100vw]">
        {/* Gradients for fading edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="flex overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 30
            }}
            className="flex gap-6 px-3"
          >
            {duplicatedTestimonials.map((t, idx) => (
              <div 
                key={idx} 
                className="w-[350px] md:w-[400px] shrink-0 bg-white border border-border p-8 rounded-2xl shadow-sm"
              >
                <div className="flex text-accent mb-4">
                  {"★".repeat(t.rating)}
                </div>
                <p className="text-foreground text-lg mb-6 leading-relaxed">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center font-bold text-foreground">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-sm">{t.name}</h4>
                    <p className="text-muted-foreground text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

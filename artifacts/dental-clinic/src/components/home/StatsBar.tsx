import { motion } from "framer-motion";

export default function StatsBar() {
  const stats = [
    { value: "10,000+", label: "Happy Patients" },
    { value: "15+", label: "Years Experience" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "50+", label: "Awards Won" },
  ];

  return (
    <div className="relative -mt-10 z-20 container mx-auto px-4 md:px-6" data-testid="section-stats">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="bg-white/80 backdrop-blur-xl border border-white shadow-xl rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-border/50"
      >
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center justify-center text-center px-4">
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</h3>
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

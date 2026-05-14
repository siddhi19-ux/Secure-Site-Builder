import { motion } from "framer-motion";
import { ShieldCheck, Stethoscope, Clock, Sparkles } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <ShieldCheck size={32} className="text-primary" />,
      title: "Premium Care",
      description: "We use only the highest quality materials and state-of-the-art equipment for all procedures.",
    },
    {
      icon: <Stethoscope size={32} className="text-primary" />,
      title: "Expert Specialists",
      description: "Our board-certified dentists have decades of combined experience in advanced dentistry.",
    },
    {
      icon: <Clock size={32} className="text-primary" />,
      title: "Respect for Your Time",
      description: "Zero wait times. Your appointment starts exactly when scheduled in our private suites.",
    },
    {
      icon: <Sparkles size={32} className="text-primary" />,
      title: "Spa-like Environment",
      description: "Relaxing atmosphere with amenities designed to alleviate any dental anxiety.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="py-24 bg-background" data-testid="section-why-choose-us">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-3">The BrightSmile Difference</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Elevating the standard of dental care</h3>
          <p className="text-lg text-muted-foreground">
            We believe a visit to the dentist shouldn't just be painless—it should be a premium experience you actually look forward to.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className="bg-white p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                {feature.icon}
              </div>
              <h4 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h4>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

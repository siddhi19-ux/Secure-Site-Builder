import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Services() {
  const [activeTab, setActiveTab] = useState("cosmetic");

  const serviceCategories = [
    { id: "cosmetic", label: "Cosmetic" },
    { id: "general", label: "General" },
    { id: "restorative", label: "Restorative" },
    { id: "orthodontics", label: "Orthodontics" },
  ];

  const servicesDetails = {
    cosmetic: [
      {
        title: "Porcelain Veneers",
        desc: "Ultra-thin ceramic shells custom-crafted to cover imperfections and create a flawless, natural-looking smile.",
        image: "https://picsum.photos/600/400?random=101"
      },
      {
        title: "Professional Whitening",
        desc: "Advanced laser whitening treatments that brighten your smile up to 8 shades in a single comfortable session.",
        image: "https://picsum.photos/600/400?random=102"
      },
      {
        title: "Dental Bonding",
        desc: "A quick, conservative treatment using tooth-colored resin to repair chips, cracks, or gaps seamlessly.",
        image: "https://picsum.photos/600/400?random=103"
      }
    ],
    general: [
      {
        title: "Comprehensive Exams",
        desc: "In-depth evaluations utilizing 3D imaging to assess total oral health and catch issues early.",
        image: "https://picsum.photos/600/400?random=104"
      },
      {
        title: "Prophylactic Cleanings",
        desc: "Thorough, gentle cleanings by our expert hygienists to maintain optimal periodontal health.",
        image: "https://picsum.photos/600/400?random=105"
      }
    ],
    restorative: [
      {
        title: "Dental Implants",
        desc: "The gold standard for tooth replacement, offering permanent stability and natural aesthetics.",
        image: "https://picsum.photos/600/400?random=106"
      },
      {
        title: "Ceramic Crowns",
        desc: "Custom-milled, metal-free crowns that restore strength and beauty to damaged teeth.",
        image: "https://picsum.photos/600/400?random=107"
      }
    ],
    orthodontics: [
      {
        title: "Invisalign®",
        desc: "The virtually invisible way to straighten teeth without the restrictions of traditional braces.",
        image: "https://picsum.photos/600/400?random=108"
      }
    ]
  };

  return (
    <div className="min-h-[100dvh] flex flex-col w-full bg-background" data-testid="page-services">
      <Header />
      <main className="flex-1 pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Our Services</h1>
            <p className="text-xl text-muted-foreground">
              Comprehensive, premium dental care tailored to your unique needs and aesthetic goals.
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="mb-12 bg-secondary p-1 rounded-xl flex flex-wrap h-auto">
              {serviceCategories.map((cat) => (
                <TabsTrigger 
                  key={cat.id} 
                  value={cat.id}
                  className="rounded-lg text-base py-3 px-6 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm flex-1 md:flex-none"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(servicesDetails).map(([key, items]) => (
              <TabsContent key={key} value={key} className="mt-0">
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                  <div className="space-y-8">
                    {items.map((item, idx) => (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-white p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow"
                      >
                        <h3 className="text-2xl font-bold text-foreground mb-3">{item.title}</h3>
                        <p className="text-muted-foreground mb-6">{item.desc}</p>
                        <Link href="/booking">
                          <Button variant="outline" className="text-primary hover:text-primary">Book Consultation</Button>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                  <div className="sticky top-32 hidden lg:block h-[600px] rounded-2xl overflow-hidden shadow-xl">
                    <img 
                      src={items[0].image} 
                      alt={items[0].title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>

          <div className="mt-24 pt-24 border-t border-border">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Frequently Asked Questions</h2>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1" className="border-border">
                  <AccordionTrigger className="text-lg font-medium hover:text-primary">Do you accept new patients?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base">
                    Yes, we are currently accepting new patients. We recommend scheduling an initial consultation so we can understand your needs and craft a personalized care plan.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="border-border">
                  <AccordionTrigger className="text-lg font-medium hover:text-primary">What happens during a consultation?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base">
                    Your initial consultation includes a comprehensive examination, 3D imaging, and a one-on-one discussion with our specialists about your dental health and aesthetic goals.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="border-border">
                  <AccordionTrigger className="text-lg font-medium hover:text-primary">Do you offer sedation dentistry?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base">
                    Absolutely. We understand dental anxiety is real. We offer various sedation options from laughing gas to IV sedation to ensure your experience is completely stress-free.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

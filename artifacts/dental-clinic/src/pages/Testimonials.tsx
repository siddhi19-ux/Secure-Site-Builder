import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import TestimonialsMarquee from "@/components/home/TestimonialsMarquee";

export default function Testimonials() {
  const reviews = [
    {
      name: "Michael Chang",
      date: "October 2023",
      rating: 5,
      title: "Life-changing experience",
      content: "I avoided the dentist for 10 years due to extreme anxiety. Dr. Roberts and the entire team at BrightSmile completely changed my perspective. The environment is so calming, and they explained every single step before proceeding. I actually enjoy my visits now."
    },
    {
      name: "Sarah Jenkins",
      date: "August 2023",
      rating: 5,
      title: "Flawless veneers",
      content: "After consulting with three different aesthetic dentists, I chose BrightSmile for my veneers. Best decision ever. They didn't just give me bright white teeth; they designed a smile that fits my face perfectly. The attention to detail is unmatched."
    },
    {
      name: "David Alinsky",
      date: "January 2024",
      rating: 5,
      title: "Incredible implant work",
      content: "The implant process was much easier than I anticipated. The 3D imaging technology they use makes everything incredibly precise. I had zero pain during recovery, and my new tooth feels exactly like a natural one."
    },
    {
      name: "Elena Rodriguez",
      date: "November 2023",
      rating: 5,
      title: "A clinic that respects your time",
      content: "As a busy executive, I deeply appreciate that they never keep me waiting. My appointment starts exactly on time, every time. The care is efficient but never feels rushed. A truly premium service."
    },
    {
      name: "Thomas Wright",
      date: "March 2024",
      rating: 5,
      title: "Great for the whole family",
      content: "My wife and I bring our two teenagers here. It's rare to find a high-end clinic that is also so great with younger patients. The hygienists are incredibly gentle and thorough."
    },
    {
      name: "Aisha Patel",
      date: "February 2024",
      rating: 5,
      title: "Worth every penny",
      content: "You get what you pay for. The level of service, the luxurious clinic environment, and the expertise of the doctors make this practice stand out from any other I've been to."
    }
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col w-full bg-background" data-testid="page-testimonials">
      <Header />
      <main className="flex-1 pt-24">
        {/* Marquee Section */}
        <div className="bg-secondary/30 pt-16">
          <TestimonialsMarquee />
        </div>

        {/* Detailed Reviews Grid */}
        <section className="py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-4">Detailed Patient Stories</h2>
              <p className="text-muted-foreground">Read in-depth experiences from our community of patients.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {reviews.map((review, idx) => (
                <div key={idx} className="bg-white p-8 rounded-2xl border border-border shadow-sm">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h4 className="font-bold text-foreground text-lg">{review.name}</h4>
                      <p className="text-sm text-muted-foreground">{review.date}</p>
                    </div>
                    <div className="flex text-accent text-sm">
                      {"★".repeat(review.rating)}
                    </div>
                  </div>
                  <h5 className="font-semibold text-foreground mb-3 text-lg">"{review.title}"</h5>
                  <p className="text-muted-foreground leading-relaxed">
                    {review.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

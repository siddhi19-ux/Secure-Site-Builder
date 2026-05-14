import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BookingForm from "@/components/booking/BookingForm";

export default function Booking() {
  return (
    <div className="min-h-[100dvh] flex flex-col w-full bg-background" data-testid="page-booking">
      <Header />
      <main className="flex-1 pt-32 pb-24 relative overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary/5 rounded-bl-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-accent/5 rounded-tr-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Book Your Visit</h1>
            <p className="text-lg text-muted-foreground">
              Take the first step towards your perfect smile. Fill out the form below and our concierge team will reach out to confirm your appointment.
            </p>
          </div>

          <BookingForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}

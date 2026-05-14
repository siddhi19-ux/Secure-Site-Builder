import { Link } from "wouter";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white pt-16 pb-8" data-testid="layout-footer">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                B
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                BrightSmile
              </span>
            </div>
            <p className="text-white/70 mb-6 text-sm leading-relaxed">
              A premium dental practice dedicated to providing exceptional care in a serene, modern environment.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/">
                  <span className="text-white/70 hover:text-white transition-colors cursor-pointer text-sm">Home</span>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <span className="text-white/70 hover:text-white transition-colors cursor-pointer text-sm">Services</span>
                </Link>
              </li>
              <li>
                <Link href="/gallery">
                  <span className="text-white/70 hover:text-white transition-colors cursor-pointer text-sm">Gallery</span>
                </Link>
              </li>
              <li>
                <Link href="/testimonials">
                  <span className="text-white/70 hover:text-white transition-colors cursor-pointer text-sm">Testimonials</span>
                </Link>
              </li>
              <li>
                <Link href="/booking">
                  <span className="text-white/70 hover:text-white transition-colors cursor-pointer text-sm">Book Appointment</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-white/70">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <span>123 Luxury Ave, Suite 400<br />New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/70">
                <Phone size={18} className="text-primary shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/70">
                <Mail size={18} className="text-primary shrink-0" />
                <span>hello@brightsmile.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Hours</h3>
            <ul className="space-y-3">
              <li className="flex justify-between items-center text-sm text-white/70 border-b border-white/10 pb-2">
                <span className="flex items-center gap-2"><Clock size={14} className="text-primary" /> Mon - Fri</span>
                <span>8:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between items-center text-sm text-white/70 border-b border-white/10 pb-2">
                <span className="flex items-center gap-2"><Clock size={14} className="text-primary" /> Saturday</span>
                <span>9:00 AM - 2:00 PM</span>
              </li>
              <li className="flex justify-between items-center text-sm text-white/70">
                <span className="flex items-center gap-2"><Clock size={14} className="text-primary" /> Sunday</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} BrightSmile Dental Clinic. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/50">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

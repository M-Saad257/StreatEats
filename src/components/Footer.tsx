import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="text-2xl font-bold tracking-tight">
              <span className="text-primary">STREET</span>
              <span className="text-white">EATS</span>
            </div>
            <p className="text-gray-400 max-w-xs">
              Best Wraps & Loaded Fries in Islamabad. Your late-night craving saver.
            </p>
            <div className="flex space-x-4 pt-4">
              <a href="https://www.facebook.com/people/StreetEatspk/61584695512337/#" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors">
                <FacebookIcon />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="https://www.instagram.com/streeteats.pk" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors">
                <InstagramIcon />
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-primary transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/menu" className="text-gray-400 hover:text-primary transition-colors">Full Menu</Link>
              </li>
              <li>
                <Link href="/#about" className="text-gray-400 hover:text-primary transition-colors">Our Story</Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-primary transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider">Find Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>1, I-10 Markaz, Islamabad, 44000</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+92 335 9988880</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Clock className="h-5 w-5 text-primary shrink-0" />
                <span>4:00 PM – 2:00 AM (Daily)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Street Eats - Wrap Lab. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <span>Cash Only on Delivery/Takeaway</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

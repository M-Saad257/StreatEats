import SectionHeader from "@/components/SectionHeader";
import { Clock, MapPin, Phone, MessageCircle } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Contact Us | Street Eats I-10",
  description: "Get in touch with Street Eats in Islamabad. View our location, timings, and place your order.",
};

export default function ContactPage() {
  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      <SectionHeader title="Contact Us" subtitle="We're here to satisfy your late-night food cravings" />
      
      <div className="grid md:grid-cols-2 gap-12 mt-12">
        <div className="space-y-8">
          <div className="bg-neutral-900 border border-white/10 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Store Information</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full shrink-0">
                  <MapPin className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Location</h4>
                  <p className="text-gray-400 mt-1 leading-relaxed">1, I-10 Markaz, Islamabad, 44000<br />(Inside food street)</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full shrink-0">
                  <Clock className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Opening Hours</h4>
                  <p className="text-gray-400 mt-1">4:00 PM – 2:00 AM (Daily)</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full shrink-0">
                  <Phone className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Phone Number</h4>
                  <p className="text-gray-400 mt-1">+92 335 9988880</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-black to-neutral-900 border border-primary/20 rounded-2xl p-8 shadow-[0_0_30px_rgba(250,204,21,0.05)]">
            <h3 className="text-2xl font-bold text-white mb-4">Place an Order</h3>
            <p className="text-gray-400 mb-6">
              We offer Takeaway, Delivery, and No-contact delivery. Send us a message on WhatsApp to place your order directly.
            </p>
            <Link
              href="https://wa.me/923359988880"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-full bg-[#25D366] text-white px-6 py-4 rounded-xl font-bold text-lg hover:bg-[#20bd5a] transition-colors gap-3"
            >
              <MessageCircle className="w-6 h-6" />
              Order via WhatsApp
            </Link>
          </div>
        </div>
        
        <div className="bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden h-full min-h-[400px] flex flex-col">
          <div className="p-4 bg-black border-b border-white/10">
            <h3 className="text-white font-bold text-lg flex items-center gap-2">
              <MapPin className="text-primary w-5 h-5" /> Visit Us
            </h3>
          </div>
          <div className="flex-grow w-full relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.325997087693!2d73.02984927575304!3d33.64868017331184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df95c4cfc65df5%3A0x6a1a7f0e0c0c0c0c!2sI-10%20Markaz%20Islamabad%2C%20Islamabad%20Capital%20Territory%2C%20Pakistan!5e0!3m2!1sen!2s!4v1709230000000!5m2!1sen!2s" 
              className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500" 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps location of Street Eats I-10"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

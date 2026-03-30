import Image from "next/image";
import Link from "next/link";
import { Star, ChevronRight, Utensils, Clock, MapPin } from "lucide-react";
import OpenIndicator from "@/components/OpenIndicator";
import SectionHeader from "@/components/SectionHeader";
import { PopularItemCard } from "@/components/ItemCard";

export default function Home() {
  return (
    <>
      <section className="relative min-h-[90vh] flex items-center pt-10 pb-20 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero_food.png"
            alt="Delicious Wraps and Loaded Fries"
            fill
            className="object-cover object-center brightness-110"
            priority
          />
          <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]"></div>
          {/* Yellow gradient accent overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-2xl">
            <div className="mb-6">
              <OpenIndicator />
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
              <span className="block text-white">Best Wraps &</span>
              <span className="block text-primary">Loaded Fries</span>
              <span className="block text-white text-3xl md:text-5xl mt-2">in Islamabad</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-lg leading-relaxed">
              Craving something good? Try our fresh wraps & loaded fries.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="https://wa.me/923359988880"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-primary text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-500 transition-all shadow-[0_0_20px_rgba(250,204,21,0.3)] hover:scale-105"
              >
                Order Now <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="#menu-highlights"
                className="inline-flex items-center justify-center bg-white/10 text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all backdrop-blur-sm"
              >
                View Menu
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                {["A N", "U T", "S K", "N T"].map((letter, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-gray-800 flex items-center justify-center overflow-hidden">
                    <span className="text-xs font-bold text-gray-400">{letter}</span>
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`w-4 h-4 ${star <= 4 ? "text-primary fill-primary" : "text-gray-600 fill-gray-600"}`} />
                  ))}
                  <span className="ml-2 text-white font-bold">4.3/5</span>
                </div>
                <p className="text-sm text-gray-400">from 94+ happy customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Our Story" subtitle="A local favorite at I-10 Markaz food street" />

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center pt-10">
                <div className="text-center p-8 bg-black/60 backdrop-blur-md rounded-xl border border-primary/20">
                  <span className="text-primary font-bold text-4xl block mb-2">STREET</span>
                  <span className="text-white font-bold text-4xl block">EATS</span>
                  <div className="w-12 h-1 bg-white mx-auto mt-4"></div>
                  <p className="text-gray-400 mt-4 font-medium tracking-widest text-sm uppercase">Wrap Lab</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-white">Born in the streets, made for the cravings.</h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                Street Eats started with a simple idea: serving high-quality, mouth-watering fast food that doesn't break the bank. Located in the bustling heart of I-10 Markaz food street, we've quickly become a staple for late-night foodies, students, and groups looking for the perfect bite.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl border border-primary/20 flex-shrink-0">
                    <Utensils className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Affordable & Tasty</h4>
                    <p className="text-sm text-gray-400">Premium taste at Rs 500 – Rs 1000 per person.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl border border-primary/20 flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Late Night Delivery</h4>
                    <p className="text-sm text-gray-400">Craving after midnight? We're open till 2:00 AM.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section id="menu-highlights" className="py-24 bg-neutral-950 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Popular Items" subtitle="Our best-selling wraps and loaded fries" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Zinger Wrap", desc: "Crispy fried chicken zinger wrap with signature sauce.", price: "Rs 380", tag: "Best Seller" },
              { name: "Street Eats Special Fries", desc: "The ultimate loaded fries experience with all the toppings.", price: "Rs 450", tag: "Must Try" },
              { name: "Deal 3", desc: "1 BBQ Wrap + 1 Pizza Fries (Small).", price: "Rs 650", tag: "Hot Deal" },
            ].map((item, idx) => (
              <PopularItemCard key={idx} item={item} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/menu" className="inline-flex items-center justify-center border-2 border-primary text-primary px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-black transition-all">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Customer Reviews" subtitle="See what our amazing community has to say" />

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Ali Raza",
                review: "Absolutely love the Chef Special Wrap! The sauces are unique and portions are generous for the price.",
                rating: 5
              },
              {
                name: "Sara Khan",
                review: "Best place for late-night cravings. The loaded pizza fries are out of this world. Highly recommend!",
                rating: 5
              },
              {
                name: "Usman Ahmed",
                review: "Good food but can get a bit slow during rush hour. Still, the taste makes up for the wait time.",
                rating: 4
              }
            ].map((review, idx) => (
              <div key={idx} className="bg-neutral-900 border border-white/5 rounded-2xl p-6 relative">
                <div className="flex items-center mb-4 text-primary gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`w-4 h-4 ${star <= review.rating ? "fill-primary" : "fill-transparent border-primary"}`} />
                  ))}
                </div>
                <p className="text-gray-300 italic mb-6">"{review.review}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/20 text-primary rounded-full flex items-center justify-center font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{review.name}</h4>
                    <span className="text-xs text-gray-500">Verified Customer</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import SectionHeader from "@/components/SectionHeader";

export const metadata = {
  title: "Menu | Street Eats I-10",
  description: "Explore our full menu of delicious wraps, loaded fries, and deals at Street Eats I-10.",
};

const menuItems = {
  "Our Signature Wraps": [
    { name: "Chef Special Wrap", desc: "Our signature chicken wrap with secret sauces, fresh veggies, and melted cheese.", price: "Rs 650", tag: "Best Seller" },
    { name: "BBQ Wrap", desc: "Smoky BBQ chicken chunks, caramelized onions, and signature BBQ sauce.", price: "Rs 550" },
    { name: "Butter Chicken Wrap", desc: "Rich and creamy butter chicken filling wrapped in a soft, freshly toasted tortilla.", price: "Rs 600" },
    { name: "Seekh Kebab Wrap", desc: "Juicy beef seekh kebabs with mint chutney and fresh salad.", price: "Rs 500" },
  ],
  "Loaded Fries": [
    { name: "Loaded Fries", desc: "Crispy fries topped with grilled chicken chunks, jalapeños, olives, and signature sauce.", price: "Rs 550", tag: "Must Try" },
    { name: "Pizza Fries", desc: "Fries baked with pizza sauce, pepperoni, mozzarella, and oregano.", price: "Rs 700" },
    { name: "Afghan Special Fries", desc: "Fries tossed in special Afghan spices and served with garlic mayo.", price: "Rs 450" },
  ],
  "Deals & Combos": [
    { name: "Student Deal", desc: "1 Wrap (Any) + Regular Fries + 345ml Drink", price: "Rs 800", tag: "Value" },
    { name: "Midnight Platter", desc: "2 Wraps + Large Loaded Fries + 2 Drinks", price: "Rs 1500" },
  ]
};

export default function MenuPage() {
  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      <SectionHeader title="Our Menu" subtitle="Freshly made to order just for you" />
      
      <div className="space-y-16">
        {Object.entries(menuItems).map(([category, items]) => (
          <section key={category}>
            <h3 className="text-3xl font-bold text-white mb-8 pb-2 border-b border-white/10">{category}</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {items.map((item, idx) => (
                <div key={idx} className="bg-neutral-900 border border-white/5 rounded-2xl p-6 flex flex-col sm:flex-row justify-between gap-4 hover:border-primary/30 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-xl font-bold text-white">{item.name}</h4>
                      {item.tag && <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs font-bold rounded-md">{item.tag}</span>}
                    </div>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                  <div className="flex items-center sm:items-start justify-end sm:w-24 shrink-0">
                    <span className="text-xl font-bold text-primary">{item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

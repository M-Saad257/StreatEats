import SectionHeader from "@/components/SectionHeader";
import { MenuItemCard } from "@/components/ItemCard";

export const metadata = {
  title: "Menu | Street Eats I-10",
  description: "Explore our full menu of delicious wraps, loaded fries, and deals at Street Eats I-10.",
};

const menuItems = {
  "Grilled Wraps": [
    { name: "BBQ Wrap", desc: "Smoky BBQ chicken with fresh veggies.", price: "Rs 350", tag: "Popular" },
    { name: "Zinger Wrap", desc: "Crispy fried chicken zinger wrap.", price: "Rs 380", tag: "Best Seller" },
    { name: "Seekh Kabab Wrap", desc: "Juicy seekh kabab with chutney.", price: "Rs 300" },
    { name: "Chicken Sausage Wrap", desc: "Grilled chicken sausage wrap.", price: "Rs 250" },
    { name: "Beef Sausage Wrap", desc: "Grilled beef sausage wrap.", price: "Rs 250" },
    { name: "Street Eats Mix Wrap", desc: "Our signature mix of all meats.", price: "Rs 450", tag: "Must Try" },
    { name: "Meat Loaf Wrap", desc: "Special meat loaf recipe wrap.", price: "Rs 350" },
  ],
  "Afghani Burgers": [
    { name: "BBQ Burger", desc: "Classic Afghani style BBQ burger.", price: "Rs 350" },
    { name: "Zinger Burger", desc: "Crispy zinger chicken in Afghani bread.", price: "Rs 380", tag: "New" },
    { name: "Chicken Sausage Burger", desc: "Chicken sausage Afghani burger.", price: "Rs 250" },
    { name: "Beef Sausage Burger", desc: "Beef sausage Afghani burger.", price: "Rs 250" },
    { name: "Seekh Kabab Burger", desc: "Seekh kabab loaded burger.", price: "Rs 300" },
    { name: "Meat Loaf Burger", desc: "Meat loaf special Afghani burger.", price: "Rs 350" },
  ],
  "Loaded Fries": [
    { name: "BBQ Fries", desc: "Fries topped with BBQ chicken chunks.", price: "Rs 300" },
    { name: "Seekh kabab Fries", desc: "Loaded with seekh kabab chunks.", price: "Rs 250" },
    { name: "Pizza Fries (Small)", desc: "Baked with pizza sauce and cheese.", price: "Rs 350", tag: "Popular" },
    { name: "Pizza Fries (Large)", desc: "Large serving of our cheesy pizza fries.", price: "Rs 600" },
    { name: "Street Eats Special Fries", desc: "The ultimate loaded fries experience.", price: "Rs 450", tag: "Must Try" },
    { name: "Plain Fries", desc: "Classic salted fries.", price: "Rs 150" },
  ],
  "Shawarma": [
    { name: "Grilled Shawarma", desc: "Special grilled chicken shawarma.", price: "Rs 350" },
    { name: "Shawarma", desc: "Classic chicken shawarma.", price: "Rs 250" },
  ],
  "Deals": [
    { name: "Deal 1", desc: "2 BBQ Wraps", price: "Rs 650", tag: "Value" },
    { name: "Deal 2", desc: "1 Seekh Wrap + 1 Chicken Sausage Wrap", price: "Rs 500" },
    { name: "Deal 3", desc: "1 BBQ Wrap + 1 Pizza Fries (Small)", price: "Rs 650", tag: "Hot" },
    { name: "Deal 4", desc: "2 BBQ Wraps + 1 Chicken Sausage Wrap + 1 BBQ Fries", price: "Rs 1100" },
    { name: "Deal 5", desc: "3 BBQ Wraps + 1 Zinger Wrap + 1 Pizza Fries (Small)", price: "Rs 1500", tag: "Party" },
  ],
  "Extras & Drinks": [
    { name: "Make it a Meal", desc: "Add Drink + Fries to any item.", price: "Rs 150", tag: "Recommended" },
    { name: "Add Zinger Chicken", desc: "Extra zinger piece.", price: "Rs 150" },
    { name: "Add BBQ Chicken", desc: "Extra BBQ chicken chunks.", price: "Rs 100" },
    { name: "Cold Drink (Can)", desc: "Pepsi / 7up", price: "Rs 90" },
    { name: "Cold Drink 1.5L", desc: "Family size Pepsi", price: "Rs 230" },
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
                <MenuItemCard key={idx} item={{
                  name: item.name,
                  desc: item.desc,
                  price: item.price,
                  tag: 'tag' in item ? item.tag as string : undefined
                }} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

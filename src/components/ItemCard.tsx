"use client";

import { useState } from "react";
import { Plus, Minus, ShoppingBag } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

const WHATSAPP_NUMBER = "923359988880";

type ItemProps = {
  name: string;
  desc: string;
  price: string;
  tag?: string | null;
};

export function PopularItemCard({ item }: { item: ItemProps }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, setIsCartDrawerOpen } = useAppContext();

  const handleMinus = () => setQuantity(Math.max(1, quantity - 1));
  const handlePlus = () => setQuantity(quantity + 1);

  const handleAddToCart = () => {
    const numericPrice = parseInt(item.price.replace(/[^\d]/g, ""), 10) || 0;
    addToCart({ name: item.name, price: numericPrice }, quantity);
    setQuantity(1);
    setIsCartDrawerOpen(true);
  };

  return (
    <div className="bg-black border border-white/10 rounded-2xl p-6 hover:border-primary/50 transition-colors group relative overflow-hidden flex flex-col h-full">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10 group-hover:bg-primary/10 transition-colors"></div>
      
      {item.tag && <span className="inline-block px-3 py-1 bg-primary text-black text-xs font-bold rounded-full mb-4">{item.tag}</span>}
      <div className={!item.tag ? "mt-8" : ""}></div>
      
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{item.name}</h3>
      <p className="text-gray-400 text-sm mb-6 flex-grow">{item.desc}</p>
      
      <div className="mt-auto">
        <div className="flex justify-between items-center mb-5">
          <span className="text-xl font-bold text-white">{item.price}</span>
          
          <div className="flex items-center gap-3 bg-neutral-900 rounded-full px-2 py-1.5 border border-white/10">
            <button 
              onClick={handleMinus}
              disabled={quantity <= 1}
              className="w-7 h-7 flex items-center justify-center rounded-full bg-neutral-800 text-white hover:bg-primary hover:text-black transition-colors disabled:opacity-50 disabled:hover:bg-neutral-800 disabled:hover:text-white"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-sm font-bold w-4 text-center text-white">{quantity}</span>
            <button 
              onClick={handlePlus}
              className="w-7 h-7 flex items-center justify-center rounded-full bg-neutral-800 text-white hover:bg-primary hover:text-black transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <button onClick={handleAddToCart} className="w-full bg-primary/10 hover:bg-primary text-primary hover:text-black transition-colors py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 border border-primary/20 hover:border-primary">
          <ShoppingBag className="w-4 h-4" /> Add to Cart
        </button>
      </div>
    </div>
  );
}

export function MenuItemCard({ item }: { item: ItemProps }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, setIsCartDrawerOpen } = useAppContext();

  const handleMinus = () => setQuantity(Math.max(1, quantity - 1));
  const handlePlus = () => setQuantity(quantity + 1);

  const handleAddToCart = () => {
    const numericPrice = parseInt(item.price.replace(/[^\d]/g, ""), 10) || 0;
    addToCart({ name: item.name, price: numericPrice }, quantity);
    setQuantity(1);
    setIsCartDrawerOpen(true);
  };

  return (
    <div className="bg-neutral-900 border border-white/5 rounded-2xl p-6 flex flex-col hover:border-primary/30 transition-colors h-full">
      <div className="flex flex-col sm:flex-row justify-between gap-4 flex-grow mb-5">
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
      
      <div className="mt-auto flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-5">
        <div className="flex items-center gap-3 bg-black rounded-full px-2 py-1.5 border border-white/10 w-full sm:w-auto justify-center">
          <button 
            onClick={handleMinus}
            disabled={quantity <= 1}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-neutral-800 text-white hover:bg-primary hover:text-black transition-colors disabled:opacity-50 disabled:hover:bg-neutral-800 disabled:hover:text-white"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="text-base font-bold w-6 text-center text-white">{quantity}</span>
          <button 
            onClick={handlePlus}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-neutral-800 text-white hover:bg-primary hover:text-black transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        
        <button onClick={handleAddToCart} className="w-full sm:w-auto bg-primary text-black hover:bg-yellow-500 transition-colors py-2.5 px-6 rounded-xl text-sm font-bold flex items-center justify-center gap-2">
          <ShoppingBag className="w-4 h-4" /> Add to Cart
        </button>
      </div>
    </div>
  );
}

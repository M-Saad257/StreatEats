"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

export default function AuthModal() {
  const { isAuthModalOpen, setIsAuthModalOpen, setProfile } = useAppContext();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !address) return;
    
    setProfile({ name, phone, address });
    setIsAuthModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-neutral-900 border border-white/10 rounded-3xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center p-6 border-b border-white/5">
          <h2 className="text-2xl font-bold text-white">Your Info</h2>
          <button 
            onClick={() => setIsAuthModalOpen(false)}
            className="text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <p className="text-gray-400 text-sm mb-2">
            We just need this once so we know where to deliver your hot food!
          </p>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
            <input 
              required
              type="text" 
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
              placeholder="Ali Raza"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">WhatsApp Number</label>
            <input 
              required
              type="tel" 
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
              placeholder="0300 1234567"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Delivery Address</label>
            <textarea 
              required
              value={address}
              onChange={e => setAddress(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none"
              placeholder="House 123, Street 4, I-10 Markaz..."
              rows={3}
            />
          </div>
          
          <button 
            type="submit"
            className="w-full bg-primary text-black font-bold text-lg py-4 rounded-xl hover:bg-yellow-500 transition-colors mt-2 cursor-pointer"
          >
            Save & Continue
          </button>
        </form>
      </div>
    </div>
  );
}

"use client";

import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { AnimatePresence, motion } from "framer-motion";

const WHATSAPP_NUMBER = "923359988880";

export default function CartDrawer() {
  const { 
    isCartDrawerOpen, 
    setIsCartDrawerOpen, 
    cart, 
    updateQuantity, 
    removeFromCart, 
    cartTotal, 
    deliveryFee,
    profile,
    setIsAuthModalOpen
  } = useAppContext();

  const total = cartTotal > 0 ? cartTotal + deliveryFee : 0;

  const handleCheckout = () => {
    if (!profile) {
      setIsAuthModalOpen(true);
      return;
    }

    if (cart.length === 0) return;

    // Formatting WhatsApp Message
    let text = "Hi, I want to place an order:%0A%0A";
    
    cart.forEach(item => {
      text += `${item.quantity}x ${item.name} (Rs ${item.price * item.quantity})%0A`;
    });
    
    text += "------------------%0A";
    text += `Subtotal: Rs ${cartTotal}%0A`;
    text += `Delivery: Rs ${deliveryFee}%0A`;
    text += `*Total: Rs ${total}*%0A%0A`;
    
    text += `*Delivery Details:*%0A`;
    text += `Name: ${profile.name}%0A`;
    text += `Number: ${profile.phone}%0A`;
    text += `Address: ${profile.address}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
    window.open(url, "_blank");
  };

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" 
            onClick={() => setIsCartDrawerOpen(false)}
          />
          
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-neutral-900 border-l border-white/10 shadow-2xl flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b border-white/10 bg-black/50">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <ShoppingBag className="text-primary w-6 h-6" /> Your Cart
              </h2>
              <button 
                onClick={() => setIsCartDrawerOpen(false)}
                className="text-gray-400 hover:text-white bg-white/5 rounded-full p-2 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 space-y-4">
                  <ShoppingBag className="w-16 h-16 opacity-20" />
                  <p>Your cart is looking a bit empty!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, idx) => (
                    <div key={idx} className="flex flex-col bg-black/40 border border-white/5 rounded-2xl p-4 gap-4">
                      <div className="flex justify-between items-start">
                        <h4 className="text-white font-bold">{item.name}</h4>
                        <button 
                          onClick={() => removeFromCart(item.name)}
                          className="text-red-500 hover:text-red-400 text-sm font-medium transition-colors cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3 bg-neutral-900 rounded-full px-2 py-1.5 border border-white/10">
                          <button 
                            onClick={() => updateQuantity(item.name, -1)}
                            className="w-7 h-7 flex items-center justify-center rounded-full bg-neutral-800 text-white hover:bg-primary hover:text-black transition-colors cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-sm font-bold w-4 text-center text-white">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.name, 1)}
                            className="w-7 h-7 flex items-center justify-center rounded-full bg-neutral-800 text-white hover:bg-primary hover:text-black transition-colors cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <span className="text-lg font-bold text-primary">Rs {item.price * item.quantity}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-black border-t border-white/10 space-y-4">
                <div className="space-y-2 text-gray-300">
                  <div className="flex justify-between items-center">
                    <span>Subtotal</span>
                    <span className="font-medium text-white">Rs {cartTotal}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Delivery</span>
                    <span className="font-medium text-white">Rs {deliveryFee}</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-4 border-t border-white/10 mb-6">
                  <span className="text-xl font-bold text-white">Total</span>
                  <span className="text-2xl font-black text-primary">Rs {total}</span>
                </div>

                {!profile ? (
                  <button 
                    onClick={() => setIsAuthModalOpen(true)}
                    className="w-full bg-white/10 hover:bg-white/20 text-white transition-colors py-4 rounded-xl text-lg font-bold border border-white/20 cursor-pointer"
                  >
                    Enter Delivery Details
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-primary/10 border border-primary/20 p-4 rounded-xl flex justify-between items-center">
                      <div className="overflow-hidden">
                        <p className="text-xs text-primary font-bold uppercase tracking-wider mb-1">Delivering to:</p>
                        <p className="text-white text-sm font-medium truncate">{profile.name}</p>
                        <p className="text-gray-400 text-xs truncate">{profile.address}</p>
                      </div>
                      <button onClick={() => setIsAuthModalOpen(true)} className="text-primary text-xs underline font-medium cursor-pointer">Edit</button>
                    </div>
                    
                    <button 
                      onClick={handleCheckout}
                      className="w-full bg-primary hover:bg-yellow-500 text-black transition-colors py-4 rounded-xl text-lg font-bold flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(250,204,21,0.3)] hover:scale-[1.02] cursor-pointer"
                    >
                      Confirm Order on WhatsApp
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

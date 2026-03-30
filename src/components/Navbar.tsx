"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { cart, setIsCartDrawerOpen } = useAppContext();
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "About", href: "/#about" },
    { name: "Reviews", href: "/#reviews" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-background border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex shrink-0 items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-bold text-2xl text-primary tracking-tight">STREET<span className="text-white">EATS</span></span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative flex items-center justify-center bg-primary text-primary-foreground p-3 rounded-full hover:bg-yellow-500 transition-colors shadow-[0_0_15px_rgba(250,204,21,0.3)] cursor-pointer"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-primary">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground hover:text-primary focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-b border-white/10 px-2 pt-2 pb-4 space-y-1 sm:px-3 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-white/5 rounded-md transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="px-3 pt-4">
            <button
              onClick={() => {
                setIsOpen(false);
                setIsCartDrawerOpen(true);
              }}
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-bold hover:bg-yellow-500 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              View Cart {cartItemCount > 0 ? `(${cartItemCount})` : ""}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

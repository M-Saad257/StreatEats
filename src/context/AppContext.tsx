"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type UserProfile = {
  name: string;
  phone: string;
  address: string;
};

export type CartItem = {
  name: string;
  price: number;
  quantity: number;
};

type AppContextType = {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile | null) => void;
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">, quantity: number) => void;
  updateQuantity: (name: string, delta: number) => void;
  removeFromCart: (name: string) => void;
  clearCart: () => void;
  cartTotal: number;
  deliveryFee: number;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (isOpen: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (isOpen: boolean) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfileState] = useState<UserProfile | null>(null);
  const [cart, setCartState] = useState<CartItem[]>([]);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const deliveryFee = 50;

  useEffect(() => {
    const savedProfile = localStorage.getItem("streetEats_profile");
    if (savedProfile) {
      try { setProfileState(JSON.parse(savedProfile)); } catch {}
    }
    const savedCart = localStorage.getItem("streetEats_cart");
    if (savedCart) {
      try { setCartState(JSON.parse(savedCart)); } catch {}
    }
  }, []);

  const setProfile = (newProfile: UserProfile | null) => {
    setProfileState(newProfile);
    if (newProfile) {
      localStorage.setItem("streetEats_profile", JSON.stringify(newProfile));
    } else {
      localStorage.removeItem("streetEats_profile");
    }
  };

  const saveCart = (newCart: CartItem[]) => {
    setCartState(newCart);
    localStorage.setItem("streetEats_cart", JSON.stringify(newCart));
  };

  const addToCart = (item: Omit<CartItem, "quantity">, quantity: number) => {
    const existingIndex = cart.findIndex((i) => i.name === item.name);
    let newCart = [...cart];
    if (existingIndex >= 0) {
      newCart[existingIndex].quantity += quantity;
    } else {
      newCart.push({ ...item, quantity });
    }
    saveCart(newCart);
  };

  const updateQuantity = (name: string, delta: number) => {
    let newCart = cart.map(item => {
      if (item.name === name) {
        return { ...item, quantity: item.quantity + delta };
      }
      return item;
    }).filter(item => item.quantity > 0);
    saveCart(newCart);
  };

  const removeFromCart = (name: string) => {
    saveCart(cart.filter(item => item.name !== name));
  };

  const clearCart = () => {
    saveCart([]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <AppContext.Provider value={{
      profile, setProfile,
      cart, addToCart, updateQuantity, removeFromCart, clearCart, cartTotal, deliveryFee,
      isCartDrawerOpen, setIsCartDrawerOpen,
      isAuthModalOpen, setIsAuthModalOpen
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}

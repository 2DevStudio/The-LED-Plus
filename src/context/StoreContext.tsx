"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CartItem {
  id: number;
  title: string;
  handle: string;
  price: string;
  image: string;
  quantity: number;
}

export interface WishlistItem {
  id: number;
  title: string;
  handle: string;
  price: string;
  image: string;
}

interface StoreContextType {
  cart: CartItem[];
  wishlist: WishlistItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  isProfileOpen: boolean;
  setIsProfileOpen: (open: boolean) => void;
  addToCart: (product: any, quantity?: number) => void;
  removeFromCart: (id: number) => void;
  updateCartQuantity: (id: number, quantity: number) => void;
  toggleWishlist: (product: any) => void;
  isInWishlist: (id: number) => boolean;
  profile: { name: string; email: string; phone: string; orders: any[] };
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const mockProfile = {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "(404) 555-0199",
    orders: [
      { id: "ORD-9982", date: "2026-06-15", total: "$139.98", status: "Delivered" },
      { id: "ORD-9104", date: "2026-07-01", total: "$45.00", status: "In Transit" }
    ]
  };

  // Load state from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('led_plus_cart');
    const savedWishlist = localStorage.getItem('led_plus_wishlist');
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
  }, []);

  // Sync state to local storage when changed
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('led_plus_cart', JSON.stringify(newCart));
  };

  const saveWishlist = (newWishlist: WishlistItem[]) => {
    setWishlist(newWishlist);
    localStorage.setItem('led_plus_wishlist', JSON.stringify(newWishlist));
  };

  const addToCart = (product: any, quantity: number = 1) => {
    const existingIndex = cart.findIndex(item => item.id === product.id);
    let imageUrl = 'https://via.placeholder.com/200?text=No+Image';
    if (product.images && product.images.length > 0) {
      imageUrl = product.images[0].src;
    }
    let price = '0.00';
    if (product.variants && product.variants.length > 0) {
      price = product.variants[0].price;
    }

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += quantity;
      saveCart(updated);
    } else {
      saveCart([...cart, {
        id: product.id,
        title: product.title,
        handle: product.handle,
        price,
        image: imageUrl,
        quantity
      }]);
    }
    setIsCartOpen(true); // Auto-open cart drawer when adding item
  };

  const removeFromCart = (id: number) => {
    saveCart(cart.filter(item => item.id !== id));
  };

  const updateCartQuantity = (id: number, quantity: number) => {
    saveCart(cart.map(item => item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item));
  };

  const toggleWishlist = (product: any) => {
    const existingIndex = wishlist.findIndex(item => item.id === product.id);
    let imageUrl = 'https://via.placeholder.com/200?text=No+Image';
    if (product.images && product.images.length > 0) {
      imageUrl = product.images[0].src;
    }
    let price = '0.00';
    if (product.variants && product.variants.length > 0) {
      price = product.variants[0].price;
    }

    if (existingIndex > -1) {
      saveWishlist(wishlist.filter(item => item.id !== product.id));
    } else {
      saveWishlist([...wishlist, {
        id: product.id,
        title: product.title,
        handle: product.handle,
        price,
        image: imageUrl
      }]);
    }
  };

  const isInWishlist = (id: number) => {
    return wishlist.some(item => item.id === id);
  };

  return (
    <StoreContext.Provider value={{
      cart,
      wishlist,
      isCartOpen,
      setIsCartOpen,
      isWishlistOpen,
      setIsWishlistOpen,
      isProfileOpen,
      setIsProfileOpen,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      toggleWishlist,
      isInWishlist,
      profile: mockProfile
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within a StoreProvider");
  return context;
}

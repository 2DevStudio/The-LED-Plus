"use client";

import React from 'react';
import { useStore } from '@/context/StoreContext';
import Link from 'next/link';

export default function WishlistDrawer() {
  const { wishlist, isWishlistOpen, setIsWishlistOpen, toggleWishlist, addToCart } = useStore();

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={() => setIsWishlistOpen(false)}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
      ></div>

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        {/* Drawer Panel */}
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full transform transition-all duration-300 animate-slide-in-right">
          
          {/* Header */}
          <div className="px-6 py-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Your Wishlist</h2>
            <button 
              onClick={() => setIsWishlistOpen(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors p-2"
              aria-label="Close wishlist"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {wishlist.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <p className="text-gray-500 font-medium mb-4">Your wishlist is empty</p>
                <button 
                  onClick={() => setIsWishlistOpen(false)}
                  className="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-md font-medium text-sm transition-colors"
                >
                  Explore Products
                </button>
              </div>
            ) : (
              wishlist.map((item) => (
                <div key={item.id} className="flex space-x-4 border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                  <div className="w-20 h-20 bg-gray-50 rounded-lg flex items-center justify-center p-2 border border-gray-100 flex-shrink-0">
                    <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain mix-blend-multiply" />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 line-clamp-2">
                        <Link href={`/products/${item.handle}`} onClick={() => setIsWishlistOpen(false)}>
                          {item.title}
                        </Link>
                      </h4>
                      <p className="text-sm font-bold text-primary mt-1">${item.price}</p>
                    </div>

                    <div className="flex items-center space-x-4 mt-2">
                      <button 
                        onClick={() => {
                          // Pass dummy object matching context addToCart signature
                          addToCart({ id: item.id, title: item.title, handle: item.handle, images: [{ src: item.image }], variants: [{ price: item.price }] });
                          toggleWishlist(item);
                        }}
                        className="flex-1 bg-primary hover:bg-primary-hover text-white py-1 px-3 rounded-md text-xs font-semibold transition-colors"
                      >
                        Add to Cart
                      </button>
                      <button 
                        onClick={() => toggleWishlist(item)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-1"
                        aria-label="Remove item"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

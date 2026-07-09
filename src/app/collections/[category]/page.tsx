"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';

export default function CollectionPage({ params }: { params: Promise<{ category: string }> }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [category, setCategory] = useState<string | null>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    params.then(resolvedParams => {
      setCategory(resolvedParams.category);
    });
  }, [params]);

  useEffect(() => {
    if (!category) return;

    fetch('/products.json')
      .then(res => res.json())
      .then(data => {
        const normCategory = category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        
        const filtered = data.filter((product: any) => {
          // Check type
          if (product.product_type) {
            const normType = product.product_type.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            if (normType === normCategory) return true;
            if (normCategory === 'led-panels' && normType === 'panels') return true;
          }
          
          // Check tags
          if (product.tags && Array.isArray(product.tags)) {
            return product.tags.some((tag: string) => {
              const normTag = tag.toLowerCase().replace(/[^a-z0-9]+/g, '-');
              if (normTag === normCategory) return true;
              if (normCategory === 'led-panels' && (normTag === 'panels' || normTag === 'panel')) return true;
              return false;
            });
          }
          return false;
        });

        setProducts(filtered);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load products", err);
        setLoading(false);
      });
  }, [category]);

  if (loading || !category) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  const categoryName = category
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return (
    <div className="bg-[#fcfcfc] min-h-screen pt-[104px]">
      {/* Header Banner */}
      <div className="bg-[#1a1a1a] text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-0"></div>
        <div className="max-w-[1400px] mx-auto px-6 sm:px-16 relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-[family-name:var(--font-playfair)] tracking-tight mb-4">{categoryName}</h1>
          <p className="text-base sm:text-lg text-gray-400 max-w-xl font-[family-name:var(--font-montserrat)] tracking-wide">
            Browse our premium selection of {categoryName.toLowerCase()} products. Discover elegance and quality in every detail.
          </p>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16 py-12 sm:py-20 font-[family-name:var(--font-montserrat)]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 sm:gap-y-12 gap-x-3 sm:gap-x-8">
          {products.length > 0 ? (
            products.map((product: any) => {
              // Extract the best image
              let imageUrl = 'https://via.placeholder.com/400?text=No+Image';
              if (product.images && product.images.length > 0) {
                 imageUrl = product.images[0].src;
              }

              // Extract price
              let price = '0.00';
              if (product.variants && product.variants.length > 0) {
                 price = product.variants[0].price;
              }

              const favorited = isInWishlist(product.id);

              return (
                <div key={product.id} className="group relative flex flex-col transition-all duration-500">
                  {/* Image Container */}
                  <div className="relative w-full aspect-square sm:aspect-[4/5] bg-gradient-to-br from-white to-[#fdfaf6] rounded-[1rem] sm:rounded-[1.5rem] flex items-center justify-center p-4 sm:p-8 overflow-hidden mb-4 sm:mb-6 border border-[#a87b51]/20 group-hover:border-[#a87b51]/70 shadow-[0_10px_30px_rgba(168,123,81,0.05)] group-hover:shadow-[0_20px_40px_rgba(168,123,81,0.15)] transition-all duration-500">
                    
                    {/* Inner Creative Framing */}
                    <div className="absolute inset-3 border border-[#a87b51]/10 rounded-[1rem] pointer-events-none transition-all duration-700 ease-out group-hover:inset-5 group-hover:border-[#a87b51]/40 z-10"></div>
                    
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[#a87b51]/[0.02] transition-opacity duration-500 pointer-events-none"></div>
                    <Link href={`/products/${product.handle}`} className="absolute inset-0 z-10"></Link>
                    
                    <img
                      src={imageUrl}
                      alt={product.title}
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-out relative z-0"
                    />
                    
                    {/* Floating Action Buttons */}
                    <div className="absolute top-2 right-2 sm:top-6 sm:right-6 flex flex-col space-y-2 z-20">
                      <button 
                        onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
                        className={`p-2 sm:p-3.5 rounded-full shadow-[0_4px_15px_rgb(0,0,0,0.1)] transition-all duration-300 border hover:scale-110 ${
                          favorited ? 'bg-[#a87b51] text-white border-[#a87b51]' : 'bg-white/95 backdrop-blur-md text-[#a87b51] border-white/50 hover:bg-[#a87b51] hover:text-white hover:border-[#a87b51] hover:shadow-[0_8px_25px_rgba(168,123,81,0.3)]'
                        }`}
                        aria-label="Add to wishlist"
                      >
                        <svg className="w-4 h-4" fill={favorited ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                    </div>

                    {/* Quick Add Button */}
                    <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 z-20 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100">
                      <button 
                        onClick={(e) => { e.preventDefault(); addToCart(product, 1); }}
                        className="w-full bg-white/95 backdrop-blur-md text-[#a87b51] border border-[#a87b51]/30 py-2 sm:py-3.5 text-[9px] sm:text-[10px] font-bold tracking-[0.1em] sm:tracking-[0.2em] uppercase hover:bg-[#a87b51] hover:text-white hover:border-[#a87b51] transition-all duration-300 rounded-full shadow-[0_4px_15px_rgba(168,123,81,0.1)] hover:shadow-[0_10px_25px_rgba(168,123,81,0.3)] flex justify-center items-center space-x-1 sm:space-x-2"
                      >
                        <span className="hidden sm:inline">Quick Add</span>
                        <span className="sm:hidden">Add</span>
                        <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="flex flex-col px-1 sm:px-3">
                    <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.2em] text-[#a87b51] mb-1 sm:mb-2.5 line-clamp-1">
                      {product.vendor || 'The LED Plus'}
                    </span>
                    <h3 className="text-sm sm:text-xl font-[family-name:var(--font-playfair)] text-[#1a1a1a] mb-1 sm:mb-2 leading-snug line-clamp-2">
                      <Link href={`/products/${product.handle}`} className="hover:text-[#a87b51] transition-colors">
                        {product.title}
                      </Link>
                    </h3>
                    <p className="text-sm sm:text-[16px] font-bold text-[#a87b51] mt-0.5 sm:mt-1 tracking-tight">
                      ${price}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full text-center py-12 text-gray-500">
              No products found in the "{categoryName}" collection.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

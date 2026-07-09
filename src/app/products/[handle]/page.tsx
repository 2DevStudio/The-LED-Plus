"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';

export default function ProductDetailPage({ params }: { params: Promise<{ handle: string }> }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [handle, setHandle] = useState<string | null>(null);
  const [product, setProduct] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    params.then(resolvedParams => {
      setHandle(resolvedParams.handle);
    });
  }, [params]);

  useEffect(() => {
    if (!handle) return;
    
    // Fetch products.json client-side
    fetch('/products.json')
      .then(res => res.json())
      .then(data => {
        const found = data.find((p: any) => p.handle === handle);
        setProduct(found || null);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load product", err);
        setLoading(false);
      });
  }, [handle]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Not Found</h1>
        <p className="text-gray-500 mb-8">The product you are looking for does not exist or has been removed.</p>
        <Link href="/" className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-md font-medium transition-colors">
          Back to Home
        </Link>
      </div>
    );
  }

  // Get image
  let imageUrl = 'https://via.placeholder.com/600?text=No+Image';
  if (product.images && product.images.length > 0) {
    imageUrl = product.images[0].src;
  }

  // Get price
  let price = '0.00';
  if (product.variants && product.variants.length > 0) {
    price = product.variants[0].price;
  }

  const cleanBodyHtml = product.body_html || '';
  const favorited = isInWishlist(product.id);

  return (
    <div className="bg-[#fcfcfc] min-h-screen pt-[160px] pb-24 font-[family-name:var(--font-montserrat)]">
      <div className="max-w-[1400px] mx-auto px-8 sm:px-16">
        
        {/* Breadcrumbs */}
        <nav className="text-[10px] text-gray-400 mb-12 tracking-widest uppercase font-bold">
          <Link href="/" className="hover:text-[#a87b51] transition-colors">Home</Link>
          <span className="mx-3">/</span>
          <Link href="/collections" className="hover:text-[#a87b51] transition-colors">Collections</Link>
          <span className="mx-3">/</span>
          <span className="text-[#1a1a1a]">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Gallery */}
          <div className="bg-[#f9f9f9] rounded-sm p-12 flex items-center justify-center border border-gray-100 h-[600px] relative group">
            <img 
              src={imageUrl} 
              alt={product.title} 
              className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {/* Wishlist Heart Icon */}
            <button 
              onClick={() => toggleWishlist(product)}
              className={`absolute top-6 right-6 p-3.5 rounded-full transition-all duration-300 z-20 shadow-sm ${
                favorited ? 'bg-[#1a1a1a] text-white' : 'bg-white text-gray-900 hover:bg-[#a87b51] hover:text-white'
              }`}
              aria-label="Add to wishlist"
            >
              <svg className="w-5 h-5" fill={favorited ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>

          {/* Product Meta / Actions */}
          <div className="flex flex-col pt-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a87b51] mb-5">
              {product.vendor || 'The LED Plus'}
            </span>
            <h1 className="text-4xl sm:text-5xl font-[family-name:var(--font-playfair)] text-[#1a1a1a] mb-6 leading-tight tracking-tight">
              {product.title}
            </h1>
            
            <div className="text-3xl font-bold text-[#1a1a1a] mb-12 tracking-tight">
              ${price}
            </div>

            {/* Quantity and Cart */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-14">
              <div className="flex items-center border border-gray-200 rounded-sm bg-white h-[56px]">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-6 h-full text-gray-400 hover:text-[#1a1a1a] transition-colors flex items-center justify-center"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
                </button>
                <span className="w-10 text-center text-[#1a1a1a] font-bold text-sm">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-6 h-full text-gray-400 hover:text-[#1a1a1a] transition-colors flex items-center justify-center"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                </button>
              </div>
              <button 
                onClick={() => addToCart(product, quantity)}
                className="flex-1 bg-[#1a1a1a] hover:bg-[#a87b51] text-white text-[11px] font-bold tracking-[0.2em] uppercase h-[56px] px-8 rounded-sm transition-all duration-300 shadow-sm flex items-center justify-center"
              >
                Add to Cart
              </button>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-8">
              <nav className="flex space-x-12">
                <button
                  onClick={() => setActiveTab('description')}
                  className={`pb-4 text-[11px] font-bold uppercase tracking-widest border-b-2 transition-all ${
                    activeTab === 'description' 
                      ? 'border-[#1a1a1a] text-[#1a1a1a]' 
                      : 'border-transparent text-gray-400 hover:text-gray-900'
                  }`}
                >
                  Description
                </button>
                <button
                  onClick={() => setActiveTab('details')}
                  className={`pb-4 text-[11px] font-bold uppercase tracking-widest border-b-2 transition-all ${
                    activeTab === 'details' 
                      ? 'border-[#1a1a1a] text-[#1a1a1a]' 
                      : 'border-transparent text-gray-400 hover:text-gray-900'
                  }`}
                >
                  Product Details
                </button>
              </nav>
            </div>

            {/* Tab Contents */}
            <div className="text-gray-600 text-sm leading-relaxed">
              {activeTab === 'description' && (
                <div 
                  className="prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: cleanBodyHtml }}
                />
              )}

              {activeTab === 'details' && (
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-500">Product Type</span>
                    <span className="font-semibold text-gray-900">{product.product_type || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-500">SKU</span>
                    <span className="font-semibold text-gray-900">
                      {product.variants?.[0]?.sku || 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-500">Weight</span>
                    <span className="font-semibold text-gray-900">
                      {product.variants?.[0]?.grams ? `${(product.variants[0].grams / 453.592).toFixed(2)} lbs` : 'N/A'}
                    </span>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

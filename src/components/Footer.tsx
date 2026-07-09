"use client";

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-light-gray border-t border-gray-200 pt-16 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="text-2xl font-bold text-gray-900 tracking-tighter block mb-4">
              <span className="text-primary">LED</span> PLUS
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed">
              Premium commercial and residential LED lighting solutions across the USA.
              Quality you can trust, prices you'll love.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 uppercase text-sm tracking-wider">Shop</h4>
            <ul className="space-y-3">
              <li><Link href="/collections/indoor-lighting" className="text-gray-600 hover:text-primary transition-colors text-sm">Indoor Lighting</Link></li>
              <li><Link href="/collections/outdoor-lighting" className="text-gray-600 hover:text-primary transition-colors text-sm">Outdoor Lighting</Link></li>
              <li><Link href="/collections/led-panels" className="text-gray-600 hover:text-primary transition-colors text-sm">LED Panels</Link></li>
              <li><Link href="/collections/sale" className="text-gray-600 hover:text-primary transition-colors text-sm">Clearance</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4 uppercase text-sm tracking-wider">Customer Support</h4>
            <ul className="space-y-3">
              <li><Link href="/pages/contact-us" className="text-gray-600 hover:text-primary transition-colors text-sm">Contact Us</Link></li>
              <li><Link href="/pages/shipping-returns" className="text-gray-600 hover:text-primary transition-colors text-sm">Shipping & Returns</Link></li>
              <li><Link href="/pages/faq" className="text-gray-600 hover:text-primary transition-colors text-sm">FAQ</Link></li>
              <li><Link href="/pages/track-order" className="text-gray-600 hover:text-primary transition-colors text-sm">Track Order</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4 uppercase text-sm tracking-wider">Stay Connected</h4>
            <p className="text-gray-600 text-sm mb-4">Subscribe to our newsletter for exclusive offers.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
              />
              <button 
                type="submit" 
                className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-r-md text-sm font-medium transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} The LED Plus. All rights reserved.
          </p>
          <div className="flex space-x-4">
             {/* Payment Icons Placeholder */}
             <span className="text-gray-400 text-sm italic">Secure Checkout</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

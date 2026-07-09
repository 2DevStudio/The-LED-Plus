"use client";

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-20 pb-10 border-t border-white/10 mt-16 font-[family-name:var(--font-montserrat)]">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1">
            <Link href="/" className="flex items-center mb-6">
              <img src="/logo.png" alt="The LED Plus Logo" className="h-10 w-auto object-contain brightness-0 invert" />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 font-medium">
              Premium commercial and residential LED lighting solutions across the USA.
              Quality you can trust, performance you'll love.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase text-sm tracking-widest border-b border-white/10 pb-2 inline-block">Shop</h4>
            <ul className="space-y-4">
              <li><Link href="/collections/indoor" className="text-gray-400 hover:text-[#a87b51] transition-colors text-sm font-medium">Indoor Lighting</Link></li>
              <li><Link href="/collections/outdoor" className="text-gray-400 hover:text-[#a87b51] transition-colors text-sm font-medium">Outdoor Lighting</Link></li>
              <li><Link href="/collections/signs" className="text-gray-400 hover:text-[#a87b51] transition-colors text-sm font-medium">Custom Signs</Link></li>
              <li><Link href="/collections/chandeliers" className="text-gray-400 hover:text-[#a87b51] transition-colors text-sm font-medium">Chandeliers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase text-sm tracking-widest border-b border-white/10 pb-2 inline-block">Support</h4>
            <ul className="space-y-4">
              <li><Link href="/contact" className="text-gray-400 hover:text-[#a87b51] transition-colors text-sm font-medium">Contact Us</Link></li>
              <li><Link href="/shipping" className="text-gray-400 hover:text-[#a87b51] transition-colors text-sm font-medium">Shipping & Returns</Link></li>
              <li><Link href="/faq" className="text-gray-400 hover:text-[#a87b51] transition-colors text-sm font-medium">FAQ</Link></li>
              <li><Link href="/track" className="text-gray-400 hover:text-[#a87b51] transition-colors text-sm font-medium">Track Order</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase text-sm tracking-widest border-b border-white/10 pb-2 inline-block">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-6 font-medium">Subscribe for exclusive offers and commercial updates.</p>
            <form className="flex border border-white/20 rounded-sm overflow-hidden" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="flex-1 px-4 py-3 bg-white/5 text-white focus:outline-none focus:bg-white/10 text-sm font-medium transition-colors placeholder-gray-500 w-full"
              />
              <button 
                type="submit" 
                className="bg-[#a87b51] hover:bg-white hover:text-[#1a1a1a] text-white px-6 py-3 text-xs font-bold tracking-[0.1em] transition-colors uppercase whitespace-nowrap"
              >
                Join
              </button>
            </form>
          </div>

        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-center md:text-left">
          <p className="text-gray-500 text-xs font-medium tracking-wide">
            &copy; {new Date().getFullYear()} The LED Plus. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center space-x-4 md:space-x-6 text-gray-500 text-xs font-bold tracking-widest uppercase">
             <span>Secure Checkout</span>
             <span className="hidden sm:inline">|</span>
             <span>Fast USA Shipping</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function Header() {
  const { cart, wishlist, setIsCartOpen, setIsWishlistOpen, setIsProfileOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  const searchPlaceholders = [
    "Search indoor lights...",
    "Search outdoor flood lights...",
    "Search custom business signs...",
    "Search elegant chandeliers...",
    "Search LED strip lighting..."
  ];

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % searchPlaceholders.length);
    }, 3000);
    return () => clearInterval(intervalId);
  }, [searchPlaceholders.length]);

  const iconColorClass = scrolled ? 'text-gray-700 group-hover:text-[#a87b51]' : (isHomePage ? 'text-white group-hover:text-gray-200' : 'text-gray-700 group-hover:text-[#a87b51]');
  const iconBgHoverClass = scrolled ? 'hover:bg-gray-50' : (isHomePage ? 'hover:bg-white/10' : 'hover:bg-gray-50');

  return (
    <>
    <header className={`fixed top-0 left-0 w-full z-50 flex flex-col transition-all duration-500 ease-in-out animate-fade-in-up font-[family-name:var(--font-playfair)] ${isMobileMenuOpen ? 'bg-white' : (scrolled ? 'bg-white/90 backdrop-blur-xl shadow-md border-b border-white/30' : 'bg-transparent shadow-none border-b border-transparent')}`}>
      {/* Top Black Bar */}
      <div className={`bg-[#1a1a1a] text-white text-[10px] font-medium py-2.5 px-6 sm:px-12 hidden md:flex justify-between items-center transition-all duration-300 ${scrolled ? 'h-0 py-0 opacity-0' : 'opacity-100'}`}>
        <div className="flex items-center space-x-6 text-gray-300">
          <span className="flex items-center hover:text-white transition-colors cursor-pointer tracking-wider">
            <svg className="w-3 h-3 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg> 
            (404) 314-8488
          </span>
          <span className="text-gray-600">|</span>
          <span className="flex items-center hover:text-white transition-colors cursor-pointer tracking-wider">
            <svg className="w-3 h-3 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg> 
            THELEDPLUS@GMAIL.COM
          </span>
        </div>
        <Link href="/contact" className="text-gray-300 hover:text-white transition-colors cursor-pointer tracking-widest uppercase">
          Call for Bulk & Commercial Inquiries
        </Link>
        <Link href="/contact" className="flex items-center text-gray-300 hover:text-white transition-colors cursor-pointer tracking-wider">
          <svg className="w-3 h-3 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> 
          We ship from USA Warehouse! Need Help?
        </Link>
      </div>

      {/* Main Bar */}
      <div className={`relative z-50 w-full px-4 sm:px-8 xl:px-14 flex items-center justify-between transition-all duration-300 ${scrolled || isMobileMenuOpen ? 'py-4' : 'py-5 sm:py-6'}`}>
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 mr-4 sm:mr-8 transform hover:scale-105 transition-transform duration-300">
          <img src="/logo.png" alt="The LED Plus Logo" className={`w-auto object-contain transition-all duration-300 ${scrolled || isMobileMenuOpen ? 'h-7 sm:h-8 filter invert-0' : (isHomePage ? 'h-8 sm:h-10 brightness-0 invert' : 'h-8 sm:h-10')}`} />
        </Link>
        
        {/* Nav Links (Integrated) */}
        <nav className="hidden xl:flex items-center space-x-7 text-[13px] font-bold text-[#1a1a1a] tracking-widest uppercase flex-shrink-0 mr-8">
          {['Indoor', 'Outdoor', 'Chandeliers', 'Signs', 'Past Projects', 'Catalogue'].map((item) => {
            let targetHref = `/collections/${item.toLowerCase().replace(' ', '-')}`;
            if (item === 'Catalogue') targetHref = '/catalogue';
            if (item === 'Past Projects') targetHref = '/past-projects';
            return (
              <Link 
                key={item} 
                href={targetHref} 
                className="relative group hover:text-[#a87b51] transition-colors duration-300 py-2"
              >
                {item}
                <span className="absolute bottom-1 left-0 w-0 h-[2px] bg-[#a87b51] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            );
          })}
        </nav>

        {/* Unified Search Unit */}
        <div className="flex-1 max-w-[300px] hidden lg:block mr-8 font-[family-name:var(--font-montserrat)] font-sans">
          <div className="relative group flex items-center overflow-hidden rounded-full border border-gray-200 bg-white/50 hover:bg-white/80 transition-colors duration-300 focus-within:ring-1 focus-within:ring-[#a87b51] focus-within:border-[#a87b51] focus-within:bg-white h-[36px]">
            <div className="relative flex-1 h-full flex items-center px-5">
               {/* Looping Placeholder */}
               <div className="absolute inset-0 px-5 flex items-center pointer-events-none text-gray-500 text-[12px]">
                 <span key={placeholderIndex} className="animate-fade-in-up">
                   {searchPlaceholders[placeholderIndex]}
                 </span>
               </div>
               <input 
                 type="text" 
                 className="w-full h-full bg-transparent text-xs focus:outline-none text-[#1a1a1a] relative z-10 pr-8" 
               />
            </div>
            {/* Integrated minimal search icon absolute to the right */}
            <button className="absolute right-0 top-0 bottom-0 text-gray-500 hover:text-[#a87b51] px-4 flex items-center justify-center transition-colors duration-300 z-20 bg-transparent">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-1 sm:space-x-3 flex-shrink-0">
          <Link href="/profile" className={`relative group p-2 rounded-full transition-colors duration-300 ${isMobileMenuOpen ? 'text-gray-900 hover:bg-gray-100' : iconBgHoverClass}`} onClick={() => isMobileMenuOpen && setIsMobileMenuOpen(false)}>
            <svg className={`w-5 h-5 sm:w-5 sm:h-5 transition-colors duration-300 ${isMobileMenuOpen ? 'text-gray-900' : iconColorClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            <span className="hidden sm:block absolute top-10 left-1/2 -translate-x-1/2 bg-[#1a1a1a] text-white text-[10px] py-1 px-2.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-50">
              Profile
            </span>
          </Link>
          
          <button onClick={() => setIsWishlistOpen(true)} className={`relative group p-2 rounded-full transition-colors duration-300 ${isMobileMenuOpen ? 'text-gray-900 hover:bg-gray-100' : iconBgHoverClass}`}>
            <svg className={`w-5 h-5 transition-colors duration-300 ${isMobileMenuOpen ? 'text-gray-900' : iconColorClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-0 bg-[#1a1a1a] text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold shadow-sm animate-pulse border border-white">
                {wishlist.length}
              </span>
            )}
            <span className="absolute top-10 left-1/2 -translate-x-1/2 bg-[#1a1a1a] text-white text-[10px] py-1 px-2.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-50">
              Wishlist
            </span>
          </button>
          
          <button onClick={() => setIsCartOpen(true)} className={`relative group p-2 rounded-full transition-colors duration-300 ${isMobileMenuOpen ? 'text-gray-900 hover:bg-gray-100' : iconBgHoverClass}`}>
             <svg className={`w-5 h-5 transition-colors duration-300 ${isMobileMenuOpen ? 'text-gray-900' : iconColorClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            <span className={`absolute top-1 right-0 ${cartCount > 0 ? 'bg-[#1a1a1a] text-white' : 'bg-gray-200 text-gray-500'} text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold shadow-sm transition-colors duration-300 border border-white`}>
              {cartCount > 0 ? cartCount : '0'}
            </span>
            <span className="hidden sm:block absolute top-10 left-1/2 -translate-x-1/2 bg-[#1a1a1a] text-white text-[10px] py-1 px-2.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-50">
              Cart
            </span>
          </button>
          
          {/* Mobile Menu Toggle */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`xl:hidden p-2 relative group rounded-full transition-colors duration-300 ${isMobileMenuOpen ? 'text-gray-900 hover:bg-gray-100' : iconBgHoverClass}`}>
            <svg className={`w-5 h-5 transition-colors duration-300 ${isMobileMenuOpen ? 'text-gray-900' : iconColorClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={isMobileMenuOpen ? "M6 18L18 6M6 6L18 18" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-[#fcfcfc] z-[45] transition-transform duration-500 xl:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="pt-[120px] px-8 pb-12 h-full overflow-y-auto flex flex-col font-[family-name:var(--font-montserrat)]">
          <nav className="flex flex-col space-y-4">
            {['Indoor', 'Outdoor', 'Chandeliers', 'Signs', 'Past Projects', 'Catalogue'].map((item) => {
              let targetHref = `/collections/${item.toLowerCase().replace(' ', '-')}`;
              if (item === 'Catalogue') targetHref = '/catalogue';
              if (item === 'Past Projects') targetHref = '/past-projects';
              return (
                <Link 
                  key={item} 
                  href={targetHref} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between border-b border-gray-200 pb-4 group"
                >
                  <span className="text-2xl font-[family-name:var(--font-playfair)] font-bold text-[#1a1a1a] group-hover:text-[#a87b51] transition-colors">{item}</span>
                  <svg className="w-5 h-5 text-gray-300 group-hover:text-[#a87b51] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" /></svg>
                </Link>
              );
            })}
          </nav>
          
          <div className="mt-16 text-sm text-gray-500 font-medium">
            <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="mb-6 text-[#a87b51] uppercase tracking-[0.2em] font-bold text-[10px] block hover:text-[#1a1a1a] transition-colors w-fit">Contact Us</Link>
            <a href="tel:4043148488" className="flex items-center mb-4 hover:text-[#1a1a1a] transition-colors">
              <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              (404) 314-8488
            </a>
            <a href="mailto:THELEDPLUS@GMAIL.COM" className="flex items-center hover:text-[#1a1a1a] transition-colors">
              <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              THELEDPLUS@GMAIL.COM
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

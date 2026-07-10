"use client";
import React, { useState } from 'react';

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState('');
  
  return (
    <div className="bg-[#fcfcfc] min-h-screen pt-[104px] pb-16 font-[family-name:var(--font-montserrat)] flex items-center justify-center">
      <div className="max-w-xl w-full px-6 mt-8 md:mt-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 text-center relative overflow-hidden">
          
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#1a1a1a] via-[#a87b51] to-[#1a1a1a]"></div>

          <svg className="w-16 h-16 text-[#a87b51] mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
          
          <h1 className="text-3xl font-extrabold text-[#1a1a1a] mb-4 font-[family-name:var(--font-playfair)] tracking-tight">Track Your Order</h1>
          <p className="text-gray-500 font-medium mb-8">Enter your tracking or order number below to check the real-time status of your shipment.</p>
          
          <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
            <input 
              type="text" 
              placeholder="e.g. ORD-12345" 
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#a87b51] focus:border-[#a87b51] text-sm font-medium transition-all"
            />
            <button className="w-full bg-[#1a1a1a] hover:bg-[#a87b51] text-white py-4 rounded-xl font-bold transition-colors uppercase tracking-widest text-xs shadow-md">
              Track Order
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

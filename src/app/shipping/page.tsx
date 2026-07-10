import React from 'react';

export default function ShippingReturnsPage() {
  return (
    <div className="bg-[#fcfcfc] min-h-screen pt-[104px] pb-16 font-[family-name:var(--font-montserrat)]">
      <div className="max-w-4xl mx-auto px-6 sm:px-12 mt-8 md:mt-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#1a1a1a] mb-8 font-[family-name:var(--font-playfair)] tracking-tight">Shipping & Returns</h1>
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100">
          <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4">Shipping Policy</h2>
          <p className="text-gray-600 leading-relaxed mb-10 font-medium">
            We offer fast and reliable shipping across the USA from our dedicated warehouses. Orders are typically processed within 1-2 business days.
            Standard shipping usually takes 3-5 business days. Expedited shipping options are available at checkout to meet your project deadlines.
          </p>
          <div className="w-full h-px bg-gray-100 mb-10"></div>
          <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4">Returns Policy</h2>
          <p className="text-gray-600 leading-relaxed font-medium">
            Your satisfaction is our priority. If you are not completely satisfied with your purchase, you may return it within 30 days of receipt.
            Items must be in original condition and packaging. Please contact our support team to initiate a hassle-free return or exchange.
          </p>
        </div>
      </div>
    </div>
  );
}

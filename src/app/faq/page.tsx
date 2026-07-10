import React from 'react';

export default function FAQPage() {
  return (
    <div className="bg-[#fcfcfc] min-h-screen pt-[104px] pb-16 font-[family-name:var(--font-montserrat)]">
      <div className="max-w-4xl mx-auto px-6 sm:px-12 mt-8 md:mt-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#1a1a1a] mb-8 font-[family-name:var(--font-playfair)] tracking-tight">Frequently Asked Questions</h1>
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 space-y-10">
          <div>
            <h3 className="text-xl font-bold text-[#1a1a1a] mb-3 border-l-4 border-[#a87b51] pl-4">Do you offer bulk discounts for commercial orders?</h3>
            <p className="text-gray-600 leading-relaxed font-medium ml-5">Yes! We provide tailored pricing and dedicated support for large-scale and commercial projects. Please reach out to our team to get a custom quote.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#1a1a1a] mb-3 border-l-4 border-[#a87b51] pl-4">Are the LED lights waterproof?</h3>
            <p className="text-gray-600 leading-relaxed font-medium ml-5">Our outdoor collections are engineered with high IP ratings to withstand harsh weather conditions. Be sure to check the individual product specifications for specific ratings.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#1a1a1a] mb-3 border-l-4 border-[#a87b51] pl-4">How long is the warranty?</h3>
            <p className="text-gray-600 leading-relaxed font-medium ml-5">Most of our premium products come with a generous 3 to 5-year warranty, guaranteeing quality, durability, and top-tier performance over time.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

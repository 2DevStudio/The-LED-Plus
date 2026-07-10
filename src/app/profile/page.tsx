"use client";
import React from 'react';
import { useStore } from '@/context/StoreContext';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { profile } = useStore();
  const router = useRouter();

  return (
    <div className="bg-[#fcfcfc] min-h-screen pt-[104px] pb-16 font-[family-name:var(--font-montserrat)]">
      <div className="max-w-5xl mx-auto px-6 sm:px-12 mt-8 md:mt-12">
        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 overflow-hidden">
          
          {/* Decorative Header Background */}
          <div className="bg-gradient-to-r from-[#1a1a1a] to-[#2a2a2a] h-32 md:h-40 w-full relative"></div>

          {/* Profile Header Content */}
          <div className="px-8 sm:px-12 relative">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[#a87b51] text-white flex items-center justify-center text-4xl sm:text-5xl font-bold shadow-lg border-4 border-white absolute -top-12 sm:-top-16">
              {profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}
            </div>
            
            <div className="pt-16 sm:pt-20 pb-8 flex flex-col sm:flex-row sm:justify-between sm:items-end border-b border-gray-100 gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 font-[family-name:var(--font-playfair)]">{profile.name || 'User Profile'}</h1>
                <p className="text-gray-500 font-medium mt-1">{profile.email}</p>
              </div>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-colors">
                Edit Profile
              </button>
            </div>
          </div>

          {/* Content Body */}
          <div className="px-8 sm:px-12 py-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Column: Account Details */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h3 className="text-xs font-bold text-[#a87b51] uppercase tracking-[0.2em] mb-4">Account Information</h3>
                <div className="bg-[#fcfcfc] rounded-2xl p-6 border border-gray-100 space-y-5">
                  <div>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Name</p>
                    <p className="text-sm font-bold text-gray-900">{profile.name}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Email</p>
                    <p className="text-sm font-bold text-gray-900">{profile.email}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Phone</p>
                    <p className="text-sm font-bold text-gray-900">{profile.phone}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Orders list */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-bold text-[#a87b51] uppercase tracking-[0.2em] mb-4">Order History</h3>
              {profile.orders.length === 0 ? (
                <div className="bg-[#fcfcfc] rounded-2xl p-12 border border-gray-100 text-center">
                  <svg className="w-10 h-10 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                  <p className="text-gray-500 font-medium">You haven't placed any orders yet.</p>
                  <button onClick={() => router.push('/collections')} className="mt-4 text-[#a87b51] font-bold text-sm hover:underline">Start Shopping</button>
                </div>
              ) : (
                <div className="space-y-4">
                  {profile.orders.map((order) => (
                    <div key={order.id} className="flex flex-col sm:flex-row justify-between sm:items-center py-5 px-6 bg-white border border-gray-100 rounded-2xl hover:border-[#a87b51]/30 hover:shadow-md transition-all duration-300 gap-4 sm:gap-0">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <p className="text-base font-bold text-gray-900">{order.id}</p>
                          <span className={`inline-block text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full ${
                            order.status === 'Delivered' 
                              ? 'bg-green-50 text-green-700 border border-green-200' 
                              : 'bg-orange-50 text-orange-700 border border-orange-200'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 font-medium">{order.date}</p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="text-lg font-bold text-gray-900">{order.total}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Footer actions */}
          <div className="px-8 sm:px-12 py-6 bg-[#fcfcfc] border-t border-gray-100 flex justify-end items-center">
            <button className="text-sm text-red-500 hover:text-red-700 font-bold transition-colors">
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React from 'react';
import { useStore } from '@/context/StoreContext';

export default function ProfileModal() {
  const { profile, isProfileOpen, setIsProfileOpen } = useStore();

  if (!isProfileOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={() => setIsProfileOpen(false)}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
      ></div>

      {/* Modal Box */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden transform transition-all duration-300 animate-fade-in">
        
        {/* Header */}
        <div className="px-6 py-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Your Profile</h2>
          <button 
            onClick={() => setIsProfileOpen(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          {/* User Details */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Account Information</h3>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Name</span>
                <span className="text-sm font-semibold text-gray-900">{profile.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Email</span>
                <span className="text-sm font-semibold text-gray-900">{profile.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Phone</span>
                <span className="text-sm font-semibold text-gray-900">{profile.phone}</span>
              </div>
            </div>
          </div>

          {/* Orders list */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Order History</h3>
            {profile.orders.length === 0 ? (
              <p className="text-sm text-gray-500 italic">No orders found.</p>
            ) : (
              <div className="space-y-3">
                {profile.orders.map((order) => (
                  <div key={order.id} className="flex justify-between items-center py-3 px-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{order.id}</p>
                      <p className="text-xs text-gray-500">{order.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-900">{order.total}</p>
                      <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        order.status === 'Delivered' 
                          ? 'bg-green-50 text-green-700 border border-green-100' 
                          : 'bg-orange-50 text-orange-700 border border-orange-100'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button 
            onClick={() => setIsProfileOpen(false)}
            className="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-md font-semibold text-sm transition-colors shadow-sm"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}

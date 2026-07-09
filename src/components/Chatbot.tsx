"use client";

import React, { useState } from 'react';

interface Message {
  sender: 'bot' | 'user';
  text: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'bot', text: "Hello! Welcome to The LED Plus. How can I help you illuminate your space today?" }
  ]);
  const [inputText, setInputText] = useState("");

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = { sender: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setInputText("");

    // Simulate bot response after a brief delay
    setTimeout(() => {
      let responseText = "Thanks for reaching out! A team representative will get back to you shortly, or you can call us directly at (404) 314-8488.";
      
      const lowerText = text.toLowerCase();
      if (lowerText.includes('order') || lowerText.includes('track')) {
        responseText = "To track your order, please log into your Profile or check the tracking link sent to your email (THELEDPLUS@GMAIL.COM).";
      } else if (lowerText.includes('shipping') || lowerText.includes('return')) {
        responseText = "We offer free shipping on orders over $99. Returns are accepted within 30 days of purchase in original packaging.";
      } else if (lowerText.includes('panel') || lowerText.includes('downlight')) {
        responseText = "Our LED panels and retrofit downlights are currently in stock! You can check the 'Indoor Lighting' collection to add them to your cart.";
      }

      setMessages(prev => [...prev, { sender: 'bot', text: responseText }]);
    }, 800);
  };

  const quickReplies = [
    "Track my order",
    "Shipping & Returns info",
    "Product catalog help"
  ];

  return (
    <div className="fixed bottom-6 right-6 z-[90]">
      {/* Trigger Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-primary hover:bg-primary-hover text-white rounded-full p-4 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
          aria-label="Open Chatbot"
        >
          <svg className="w-6 h-6 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white border border-gray-100 rounded-2xl shadow-2xl w-80 sm:w-96 h-[480px] flex flex-col overflow-hidden animate-slide-in-up">
          
          {/* Header */}
          <div className="bg-primary p-4 text-white flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold">L+</div>
              <div>
                <h3 className="font-bold text-sm">LED Plus Help</h3>
                <span className="text-xs text-white/85">Virtual Assistant</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition-colors p-1"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[75%] rounded-2xl p-3 text-xs leading-relaxed ${
                  msg.sender === 'user' 
                    ? 'bg-primary text-white rounded-tr-none shadow-sm' 
                    : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none shadow-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Replies */}
          <div className="px-4 py-2 bg-gray-50 flex flex-wrap gap-1.5 border-t border-gray-100">
            {quickReplies.map((reply, i) => (
              <button 
                key={i}
                onClick={() => handleSendMessage(reply)}
                className="text-[10px] font-semibold text-primary bg-white border border-gray-200 hover:bg-gray-50 px-2.5 py-1 rounded-full transition-colors"
              >
                {reply}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputText); }}
            className="p-3 border-t border-gray-100 bg-white flex space-x-2"
          >
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
            />
            <button 
              type="submit"
              className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg text-xs font-semibold transition-colors"
            >
              Send
            </button>
          </form>

        </div>
      )}
    </div>
  );
}

'use client';

import { useCartStore } from '@/lib/store';
import { useState } from 'react';

export default function CartPage() {
  const { items, removeItem, clearCart } = useCartStore();
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckout = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error('Checkout failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-gray-400 mb-6">Start customizing your bottles!</p>
        <a href="/products" className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:scale-105 transition-transform">
          Browse Products
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-4xl font-bold">Shopping Cart</h1>

      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={index} className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg">Custom Bottle Design</h3>
              <p className="text-gray-400">Quantity: {item.quantity}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-cyan-400">$29.99</p>
              <button 
                onClick={() => removeItem(item.productId)}
                className="text-red-500 hover:text-red-400 text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xl">Total</span>
          <span className="text-3xl font-bold text-cyan-400">${(items.length * 29.99).toFixed(2)}</span>
        </div>
        <button 
          onClick={handleCheckout}
          disabled={isLoading}
          className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold text-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Processing...' : 'Proceed to Checkout'}
        </button>
      </div>
    </div>
  );
}

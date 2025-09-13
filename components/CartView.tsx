import React from 'react';
// FIX: Add file extensions to imports to resolve module errors.
import { Listing, ListingType } from '../types.ts';
import ArrowLeftIcon from './icons/ArrowLeftIcon.tsx';
import TrashIcon from './icons/TrashIcon.tsx';

interface CartViewProps {
  cart: Listing[];
  onBack: () => void;
  onRemoveItem: (id: string) => void;
}

const CartView: React.FC<CartViewProps> = ({ cart, onBack, onRemoveItem }) => {
  const totalPrice = cart.reduce((sum, item) => sum + item.data.price, 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <button onClick={onBack} className="flex items-center gap-2 text-brand-primary font-semibold mb-6 hover:underline">
        <ArrowLeftIcon className="w-5 h-5" />
        Continue Shopping
      </button>
      
      <h1 className="text-3xl font-bold text-brand-dark mb-6">Your Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <p className="text-slate-600 text-lg">Your cart is empty.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md space-y-4 divide-y divide-slate-100">
            {cart.map(item => (
              <div key={item.data.id} className="flex items-center gap-4 pt-4 first:pt-0">
                <img src={item.data.imageUrl} alt={item.data.title} className="w-20 h-24 object-cover rounded-md flex-shrink-0"/>
                <div className="flex-grow">
                  <h3 className="font-bold text-lg text-brand-dark">{item.data.title}</h3>
                  {item.type === ListingType.BUNDLE && <span className="mt-1 inline-block text-xs font-semibold bg-brand-primary text-white px-2 py-0.5 rounded-full">BUNDLE</span>}
                </div>
                <div className="text-lg font-semibold text-brand-primary whitespace-nowrap">₹{item.data.price.toFixed(0)}</div>
                <button onClick={() => onRemoveItem(item.data.id)} className="text-slate-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50">
                  <TrashIcon className="w-6 h-6"/>
                </button>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
              <h2 className="text-xl font-bold text-brand-dark border-b pb-3 mb-4">Order Summary</h2>
              <div className="flex justify-between text-slate-600 mb-2">
                <span>Subtotal</span>
                <span>₹{totalPrice.toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-slate-600 mb-4">
                <span>Shipping</span>
                <span className="font-semibold text-green-600">FREE</span>
              </div>
              <div className="flex justify-between font-bold text-brand-dark text-lg border-t pt-4">
                <span>Total</span>
                <span>₹{totalPrice.toFixed(0)}</span>
              </div>
              <button 
                onClick={() => alert('Checkout functionality coming soon!')}
                className="w-full mt-6 bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartView;
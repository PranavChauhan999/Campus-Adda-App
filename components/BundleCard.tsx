import React from 'react';
// FIX: Add file extensions to imports to resolve module errors.
import { type Bundle } from '../types.ts';
import { BUNDLE_PLACEHOLDER } from '../constants.ts';
import BundlePlaceholderIcon from './icons/BundlePlaceholderIcon.tsx';
import PhoneIcon from './icons/PhoneIcon.tsx';

interface BundleCardProps {
    bundle: Bundle;
    onAddToCart: () => void;
}

const BundleCard: React.FC<BundleCardProps> = ({ bundle, onAddToCart }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-2xl border-4 border-brand-primary">
      <div className="relative">
         {bundle.imageUrl === BUNDLE_PLACEHOLDER ? (
            <div className="w-full h-64 bg-slate-200 flex items-center justify-center">
                <BundlePlaceholderIcon className="w-24 h-24 text-slate-400" />
            </div>
         ) : (
            <img src={bundle.imageUrl} alt={bundle.title} className="w-full h-64 object-cover" />
         )}
        <div className="absolute top-0 right-0 bg-brand-primary text-white text-xs font-bold px-3 py-1 m-2 rounded-full">BUNDLE DEAL</div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-brand-dark">{bundle.title}</h3>
          <div className="text-2xl font-bold text-brand-primary">₹{bundle.price.toFixed(0)}</div>
        </div>
        <p className="text-sm text-slate-700 mb-4">{bundle.description}</p>
        <div className="bg-slate-50 rounded-lg p-3 mb-4 flex-grow">
          <h4 className="font-semibold text-sm mb-2 text-slate-800">Includes:</h4>
          <ul className="list-disc list-inside text-sm space-y-1 text-slate-600">
            {bundle.books.map((book, index) => (
              <li key={index} className="truncate">
                <span className="font-medium">{book.title}</span> - {book.author}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-auto grid grid-cols-2 gap-2">
            <button 
                onClick={onAddToCart}
                className="w-full bg-white border border-brand-primary text-brand-primary hover:bg-brand-light font-bold py-2 px-4 rounded-lg transition-colors duration-300">
                Add to Cart
            </button>
            <a
                href={`tel:${bundle.books[0]?.sellerPhone}`}
                className="w-full flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300">
                <PhoneIcon className="w-4 h-4" />
                Contact Seller
            </a>
        </div>
      </div>
    </div>
  );
};

export default BundleCard;
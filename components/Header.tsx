import React from 'react';
// FIX: Add file extensions to imports to resolve module errors.
import BookOpenIcon from './icons/BookOpenIcon.tsx';
import PlusIcon from './icons/PlusIcon.tsx';
import ShoppingCartIcon from './icons/ShoppingCartIcon.tsx';
import BuildingLibraryIcon from './icons/BuildingLibraryIcon.tsx';

interface HeaderProps {
  university: string;
  onCartClick: () => void;
  onCreateClick: () => void;
  cartItemCount: number;
}

const Header: React.FC<HeaderProps> = ({ university, onCartClick, onCreateClick, cartItemCount }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <BookOpenIcon className="w-8 h-8 text-brand-primary" />
          <div>
            <h1 className="text-xl font-bold text-brand-dark">Campus Book Adda</h1>
             <div className="flex items-center gap-2">
                <BuildingLibraryIcon className="w-4 h-4 text-slate-400"/>
                <p className="text-sm text-slate-500">{university}</p>
             </div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={onCreateClick}
            className="hidden sm:flex items-center gap-2 bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
          >
            <PlusIcon className="w-5 h-5" />
            Sell a Book
          </button>
          <button onClick={onCartClick} className="relative p-2 rounded-full hover:bg-slate-100 transition-colors">
            <ShoppingCartIcon className="w-6 h-6 text-slate-600" />
            {cartItemCount > 0 && (
              <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
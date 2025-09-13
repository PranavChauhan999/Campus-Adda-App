import React from 'react';
// FIX: Add file extensions to imports to resolve module errors.
import { type Book } from '../types.ts';
import { BOOK_PLACEHOLDER } from '../constants.ts';
import BookPlaceholderIcon from './icons/BookPlaceholderIcon.tsx';
import TagIcon from './icons/TagIcon.tsx';
import PhoneIcon from './icons/PhoneIcon.tsx';

interface BookCardProps {
  book: Book;
  onViewDetails: (book: Book) => void;
  onAddToCart: () => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onViewDetails, onAddToCart }) => {
  return (
    <div 
        className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
    >
      <div 
        className="relative cursor-pointer"
        onClick={() => onViewDetails(book)}
      >
        {book.imageUrl === BOOK_PLACEHOLDER ? (
          <div className="w-full h-64 bg-slate-200 flex items-center justify-center">
            <BookPlaceholderIcon className="w-24 h-24 text-slate-400" />
          </div>
        ) : (
          <img src={book.imageUrl} alt={book.title} className="w-full h-64 object-cover" />
        )}
        <div className="absolute top-0 right-0 bg-brand-primary text-white text-xs font-bold px-3 py-1 m-2 rounded-full flex items-center gap-1">
          <TagIcon className="w-3 h-3" />
          {book.condition}
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <div 
            className="flex justify-between items-start mb-2 cursor-pointer"
            onClick={() => onViewDetails(book)}
        >
            <h3 className="text-lg font-bold text-brand-dark pr-2 flex-1">{book.title}</h3>
            <div className="text-2xl font-bold text-brand-primary whitespace-nowrap">₹{book.price.toFixed(0)}</div>
        </div>
        <p className="text-sm text-slate-500 mb-4 cursor-pointer" onClick={() => onViewDetails(book)}>by {book.author}</p>
        <p className="text-sm text-slate-700 mb-4 flex-grow cursor-pointer" onClick={() => onViewDetails(book)}>{book.description.substring(0, 100)}{book.description.length > 100 && '...'}</p>
        <div className="mt-auto grid grid-cols-2 gap-2">
            <button 
                onClick={(e) => { e.stopPropagation(); onAddToCart(); }}
                className="w-full bg-white border border-brand-primary text-brand-primary hover:bg-brand-light font-bold py-2 px-4 rounded-lg transition-colors duration-300"
            >
                Add to Cart
            </button>
            <a 
                href={`tel:${book.sellerPhone}`}
                onClick={(e) => e.stopPropagation()}
                className="w-full flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
            >
                <PhoneIcon className="w-4 h-4" />
                Contact Seller
            </a>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
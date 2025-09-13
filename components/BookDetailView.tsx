import React from 'react';
// FIX: Add file extensions to imports to resolve module errors.
import { type Book, Listing, ListingType } from '../types.ts';
import ArrowLeftIcon from './icons/ArrowLeftIcon.tsx';
import TagIcon from './icons/TagIcon.tsx';
import { BOOK_PLACEHOLDER } from '../constants.ts';
import BookPlaceholderIcon from './icons/BookPlaceholderIcon.tsx';
import PhoneIcon from './icons/PhoneIcon.tsx';
import UserCircleIcon from './icons/UserCircleIcon.tsx';

interface BookDetailViewProps {
  book: Book;
  onBack: () => void;
  onAddToCart: (listing: Listing) => void;
}

const BookDetailView: React.FC<BookDetailViewProps> = ({ book, onBack, onAddToCart }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <button onClick={onBack} className="flex items-center gap-2 text-brand-primary font-semibold mb-6 hover:underline">
        <ArrowLeftIcon className="w-5 h-5" />
        Back to Listings
      </button>

      <div className="bg-white rounded-lg shadow-xl overflow-hidden md:flex">
        <div className="md:w-1/3">
            {book.imageUrl === BOOK_PLACEHOLDER ? (
                <div className="w-full h-full bg-slate-200 flex items-center justify-center min-h-[300px]">
                    <BookPlaceholderIcon className="w-32 h-32 text-slate-400" />
                </div>
            ) : (
                <img src={book.imageUrl} alt={book.title} className="w-full h-full object-cover" />
            )}
        </div>
        <div className="p-8 md:w-2/3 flex flex-col">
            <h1 className="text-4xl font-bold text-brand-dark mb-2">{book.title}</h1>
            <p className="text-xl text-slate-600 mb-4">by {book.author}</p>
            <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl font-bold text-brand-primary">₹{book.price.toFixed(0)}</span>
                <span className="inline-flex items-center gap-2 bg-brand-primary text-white text-sm font-bold px-3 py-1 rounded-full">
                    <TagIcon className="w-4 h-4" />
                    {book.condition}
                </span>
            </div>
            
            <p className="text-slate-800 leading-relaxed mb-6 flex-grow">{book.description}</p>
            
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-6">
                <h3 className="text-sm font-semibold text-slate-500 mb-2">Seller Information</h3>
                <div className="flex items-center gap-3">
                    <UserCircleIcon className="w-10 h-10 text-slate-400 flex-shrink-0" />
                    <div>
                        <p className="font-bold text-brand-dark">{book.seller}</p>
                        <p className="text-sm text-slate-600">{book.sellerPhone}</p>
                    </div>
                </div>
            </div>

            <div className="mt-auto flex flex-col sm:flex-row gap-4">
                 <a 
                    href={`tel:${book.sellerPhone}`}
                    className="w-full sm:w-1/2 flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300">
                    <PhoneIcon className="w-5 h-5" />
                    Contact Seller
                </a>
                <button 
                    onClick={() => onAddToCart({ type: ListingType.BOOK, data: book })}
                    className="w-full sm:w-1/2 bg-white border border-brand-primary text-brand-primary hover:bg-brand-light font-bold py-3 px-6 rounded-lg transition-colors duration-300">
                    Add to Cart
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailView;
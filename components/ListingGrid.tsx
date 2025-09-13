import React from 'react';
// FIX: Add file extensions to imports to resolve module errors.
import { Listing, ListingType, type Book } from '../types.ts';
import BookCard from './BookCard.tsx';
import BundleCard from './BundleCard.tsx';

interface ListingGridProps {
  listings: Listing[];
  onViewBookDetails: (book: Book) => void;
  onAddToCart: (listing: Listing) => void;
}

const ListingGrid: React.FC<ListingGridProps> = ({ listings, onViewBookDetails, onAddToCart }) => {
  if (listings.length === 0) {
    return (
      <div className="text-center py-10">
        <h2 className="text-2xl font-semibold text-slate-600">No listings found.</h2>
        <p className="text-slate-400 mt-2">Try adjusting your search terms or switching categories.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {listings.map((listing) => {
        if (listing.type === ListingType.BOOK) {
          return <BookCard 
            key={listing.data.id} 
            book={listing.data} 
            onViewDetails={onViewBookDetails} 
            onAddToCart={() => onAddToCart(listing)}
          />;
        }
        if (listing.type === ListingType.BUNDLE) {
          return <BundleCard 
            key={listing.data.id} 
            bundle={listing.data}
            onAddToCart={() => onAddToCart(listing)}
          />;
        }
        return null;
      })}
    </div>
  );
};

export default ListingGrid;

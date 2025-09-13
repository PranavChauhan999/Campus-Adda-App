import React from 'react';

export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  condition: 'New' | 'Like New' | 'Good' | 'Acceptable';
  description: string;
  imageUrl: string;
  seller: string;
  sellerPhone: string;
  university?: string;
}

export interface Bundle {
  id: string;
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  books: Book[];
  university?: string;
}

export enum ListingType {
  BOOK = 'BOOK',
  BUNDLE = 'BUNDLE',
}

export type Listing = 
  | { type: ListingType.BOOK; data: Book }
  | { type: ListingType.BUNDLE; data: Bundle };
import React, { useState } from 'react';
// FIX: Add file extensions to imports to resolve module errors.
import { generateBookDescription, generateBookCover } from '../services/geminiService.ts';
import { type Book } from '../types.ts';
import { BOOK_PLACEHOLDER } from '../constants.ts';
import XMarkIcon from './icons/XMarkIcon.tsx';
import SparklesIcon from './icons/SparklesIcon.tsx';
import ImageIcon from './icons/ImageIcon.tsx';
import BookPlaceholderIcon from './icons/BookPlaceholderIcon.tsx';

interface CreateListingModalProps {
  onClose: () => void;
  onCreate: (newBook: Book) => void;
}

const CreateListingModal: React.FC<CreateListingModalProps> = ({ onClose, onCreate }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState('');
  const [phone, setPhone] = useState('');
  const [condition, setCondition] = useState<'Like New' | 'Good' | 'Acceptable'>('Good');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState(BOOK_PLACEHOLDER);

  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  const handleGenerateDescription = async () => {
    if (!title || !condition) {
      alert("Please enter a title and select a condition first.");
      return;
    }
    setIsGeneratingDesc(true);
    const generatedDesc = await generateBookDescription(title, condition);
    setDescription(generatedDesc);
    setIsGeneratingDesc(false);
  };

  const handleGenerateImage = async () => {
    if (!title || !description) {
      alert("Please enter a title and description first.");
      return;
    }
    setIsGeneratingImage(true);
    const imagePrompt = `A professional, clean studio photograph of a textbook titled "${title}". The book is in ${condition} condition. Minimalist background.`;
    const generatedImageUrl = await generateBookCover(imagePrompt);
    setImageUrl(generatedImageUrl);
    setIsGeneratingImage(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !author || !price || !description || !phone) {
      alert("Please fill out all required fields.");
      return;
    }
    const newBook: Book = {
      id: new Date().toISOString(),
      title,
      author,
      price: parseFloat(price),
      condition,
      description,
      imageUrl,
      seller: "You", // Assuming the current user is the seller
      sellerPhone: phone,
    };
    onCreate(newBook);
    onClose();
  };

  const inputClass = "block w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-2xl font-bold text-brand-dark">Sell a Textbook</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100">
            <XMarkIcon className="w-6 h-6 text-slate-500" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-1">Book Title*</label>
              <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label htmlFor="author" className="block text-sm font-medium text-slate-700 mb-1">Author*</label>
              <input type="text" id="author" value={author} onChange={(e) => setAuthor(e.target.value)} className={inputClass} required />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
              <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Phone Number*</label>
              <input type="tel" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-slate-700 mb-1">Price (₹)*</label>
              <input type="number" id="price" value={price} onChange={(e) => setPrice(e.target.value)} className={inputClass} required min="0" />
            </div>
          </div>
           <div>
              <label htmlFor="condition" className="block text-sm font-medium text-slate-700 mb-1">Condition*</label>
              <select id="condition" value={condition} onChange={(e) => setCondition(e.target.value as any)} className={inputClass} required>
                <option>Like New</option>
                <option>Good</option>
                <option>Acceptable</option>
              </select>
            </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">Description*</label>
            <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className={`${inputClass} min-h-[100px]`} rows={4} required></textarea>
            <button
              type="button"
              onClick={handleGenerateDescription}
              disabled={isGeneratingDesc}
              className="mt-2 flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-dark disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <SparklesIcon className="w-4 h-4" />
              {isGeneratingDesc ? 'Generating...' : 'Generate with AI'}
            </button>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Book Cover Image</label>
            <div className="aspect-[3/4] w-48 bg-slate-100 rounded-lg flex items-center justify-center">
              {imageUrl === BOOK_PLACEHOLDER ? (
                <BookPlaceholderIcon className="w-16 h-16 text-slate-300" />
              ) : (
                <img src={imageUrl} alt="Generated book cover" className="w-full h-full object-cover rounded-lg" />
              )}
            </div>
            <button
              type="button"
              onClick={handleGenerateImage}
              disabled={isGeneratingImage}
              className="mt-2 flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-dark disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ImageIcon className="w-4 h-4" />
              {isGeneratingImage ? 'Generating...' : 'Generate with AI'}
            </button>
          </div>
          <div className="pt-4 border-t flex justify-end gap-3">
            <button type="button" onClick={onClose} className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold py-2 px-4 rounded-lg transition-colors">
              Cancel
            </button>
            <button type="submit" className="bg-brand-primary hover:bg-brand-dark text-white font-bold py-2 px-4 rounded-lg transition-colors">
              Create Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateListingModal;
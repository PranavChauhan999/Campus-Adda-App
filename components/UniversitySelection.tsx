import React, { useState } from 'react';
// FIX: Add file extensions to imports to resolve module errors.
import BuildingLibraryIcon from './icons/BuildingLibraryIcon.tsx';
import BookOpenIcon from './icons/BookOpenIcon.tsx';

interface UniversitySelectionProps {
  onUniversitySelect: (university: string) => void;
}

const universities = [
  "University of Delhi",
  "Jawaharlal Nehru University",
  "Indian Institute of Technology Bombay",
  "Indian Institute of Technology Delhi",
  "University of Mumbai",
  "University of Calcutta",
  "Anna University",
  "Manipal University Jaipur",
];

const UniversitySelection: React.FC<UniversitySelectionProps> = ({ onUniversitySelect }) => {
  const [selectedUniversity, setSelectedUniversity] = useState('');

  const handleSelect = () => {
    if (selectedUniversity) {
      onUniversitySelect(selectedUniversity);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4">
      <div className="max-w-md w-full text-center">
        <div className="flex justify-center items-center gap-3 mb-4">
            <BookOpenIcon className="w-10 h-10 text-brand-primary" />
            <h1 className="text-4xl font-bold text-brand-dark">Campus Book Adda</h1>
        </div>
        <p className="text-slate-600 mb-8">Your campus marketplace for second-hand textbooks.</p>
        
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold text-slate-800 mb-1">Select Your University</h2>
          <p className="text-sm text-slate-500 mb-4">This helps us show you relevant listings.</p>
          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <BuildingLibraryIcon className="w-5 h-5 text-gray-400" />
            </div>
            <select
              value={selectedUniversity}
              onChange={(e) => setSelectedUniversity(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm appearance-none"
            >
              <option value="" disabled>Choose your university...</option>
              {universities.map(uni => (
                <option key={uni} value={uni}>{uni}</option>
              ))}
            </select>
          </div>
          <button
            onClick={handleSelect}
            disabled={!selectedUniversity}
            className="w-full mt-6 bg-brand-primary text-white font-bold py-3 rounded-lg hover:bg-brand-primary-dark transition-colors duration-300 disabled:bg-slate-300 disabled:cursor-not-allowed"
          >
            Search Books
          </button>
        </div>
      </div>
    </div>
  );
};

export default UniversitySelection;
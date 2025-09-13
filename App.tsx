import React, { useState, useMemo } from 'react';
// FIX: Add file extensions to imports to resolve module errors.
import Header from './components/Header.tsx';
import SearchBar from './components/SearchBar.tsx';
import ListingGrid from './components/ListingGrid.tsx';
import BookDetailView from './components/BookDetailView.tsx';
import CartView from './components/CartView.tsx';
import CreateListingModal from './components/CreateListingModal.tsx';
import UniversitySelection from './components/UniversitySelection.tsx';
import { type Book, type Bundle, Listing, ListingType } from './types.ts';
import { BUNDLE_PLACEHOLDER, BOOK_PLACEHOLDER } from './constants.ts';

// Mock Data
const mockBooks: Book[] = [
  // Existing Books
  { id: '1', title: 'Quantum Physics for Dummies', author: 'Steven Holzner', price: 450, condition: 'Good', description: 'A great introduction to quantum physics. Gently used with some highlighting.', imageUrl: BOOK_PLACEHOLDER, seller: 'Rohan', sellerPhone: '9876543210', university: 'Indian Institute of Technology Bombay' },
  { id: '2', title: 'Organic Chemistry', author: 'Paula Yurkanis Bruice', price: 800, condition: 'Like New', description: 'Barely used, in excellent condition. No markings.', imageUrl: BOOK_PLACEHOLDER, seller: 'Priya', sellerPhone: '9876543211', university: 'University of Delhi' },
  { id: '3', title: 'Introduction to Algorithms', author: 'CLRS', price: 600, condition: 'Acceptable', description: 'The classic algorithms textbook. Has seen some love but is perfectly usable.', imageUrl: BOOK_PLACEHOLDER, seller: 'Amit', sellerPhone: '9876543212', university: 'Indian Institute of Technology Delhi' },

  // University of Delhi (10 new books)
  { id: '4', title: 'History of Modern India', author: 'Bipan Chandra', price: 300, condition: 'Good', description: 'Perfect for DU history students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Aisha', sellerPhone: '9123456780', university: 'University of Delhi' },
  { id: '5', title: 'Principles of Microeconomics', author: 'N. Gregory Mankiw', price: 550, condition: 'Like New', description: 'Latest edition for economics honors.', imageUrl: BOOK_PLACEHOLDER, seller: 'Vikram', sellerPhone: '9123456781', university: 'University of Delhi' },
  { id: '6', title: 'The God of Small Things', author: 'Arundhati Roy', price: 250, condition: 'Acceptable', description: 'A must-read for English literature students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Sneha', sellerPhone: '9123456782', university: 'University of Delhi' },
  { id: '7', title: 'Indian Polity', author: 'M. Laxmikanth', price: 700, condition: 'Like New', description: 'Essential for Political Science majors.', imageUrl: BOOK_PLACEHOLDER, seller: 'Karan', sellerPhone: '9123456783', university: 'University of Delhi' },
  { id: '8', title: 'Business Studies for Class 12', author: 'NCERT', price: 150, condition: 'Good', description: 'Foundation book for B.Com students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Meera', sellerPhone: '9123456784', university: 'University of Delhi' },
  { id: '9', title: 'Calculus and Analytic Geometry', author: 'George B. Thomas', price: 900, condition: 'Like New', description: 'In-depth calculus guide.', imageUrl: BOOK_PLACEHOLDER, seller: 'Raj', sellerPhone: '9123456785', university: 'University of Delhi' },
  { id: '10', title: 'Fundamentals of Sociology', author: 'Giddens & Sutton', price: 450, condition: 'Acceptable', description: 'Some notes in the margins, very helpful.', imageUrl: BOOK_PLACEHOLDER, seller: 'Fatima', sellerPhone: '9123456786', university: 'University of Delhi' },
  { id: '11', title: 'Corporate Accounting', author: 'M.C. Shukla', price: 500, condition: 'Good', description: 'Standard textbook for accounting.', imageUrl: BOOK_PLACEHOLDER, seller: 'Jay', sellerPhone: '9123456787', university: 'University of Delhi' },
  { id: '12', title: 'An Introduction to Political Theory', author: 'O.P. Gauba', price: 350, condition: 'Like New', description: 'Core text for political theory.', imageUrl: BOOK_PLACEHOLDER, seller: 'Ananya', sellerPhone: '9123456788', university: 'University of Delhi' },
  { id: '13', title: 'Heat and Thermodynamics', author: 'Zemansky & Dittman', price: 650, condition: 'Good', description: 'Used for one semester.', imageUrl: BOOK_PLACEHOLDER, seller: 'Advait', sellerPhone: '9123456789', university: 'University of Delhi' },

  // Jawaharlal Nehru University (10 new books)
  { id: '14', title: 'The Structure of Scientific Revolutions', author: 'Thomas S. Kuhn', price: 400, condition: 'Good', description: 'Essential for philosophy of science.', imageUrl: BOOK_PLACEHOLDER, seller: 'Ishaan', sellerPhone: '9234567890', university: 'Jawaharlal Nehru University' },
  { id: '15', title: 'Imagined Communities', author: 'Benedict Anderson', price: 500, condition: 'Like New', description: 'Core text for sociology and international relations.', imageUrl: BOOK_PLACEHOLDER, seller: 'Noor', sellerPhone: '9234567891', university: 'Jawaharlal Nehru University' },
  { id: '16', title: 'Feminist Thought: A Comprehensive Introduction', author: 'Rosemarie Tong', price: 600, condition: 'Good', description: 'Some highlighting.', imageUrl: BOOK_PLACEHOLDER, seller: 'Kabir', sellerPhone: '9234567892', university: 'Jawaharlal Nehru University' },
  { id: '17', title: 'The Wretched of the Earth', author: 'Frantz Fanon', price: 350, condition: 'Acceptable', description: 'A classic of postcolonial studies.', imageUrl: BOOK_PLACEHOLDER, seller: 'Divya', sellerPhone: '9234567893', university: 'Jawaharlal Nehru University' },
  { id: '18', title: 'A Critical Introduction to International Relations', author: 'D. S. L. Jarvis', price: 750, condition: 'Like New', description: 'Pristine condition.', imageUrl: BOOK_PLACEHOLDER, seller: 'Arjun', sellerPhone: '9234567894', university: 'Jawaharlal Nehru University' },
  { id: '19', title: 'Europe: A History', author: 'Norman Davies', price: 1200, condition: 'Good', description: 'Massive and comprehensive.', imageUrl: BOOK_PLACEHOLDER, seller: 'Saanvi', sellerPhone: '9234567895', university: 'Jawaharlal Nehru University' },
  { id: '20', title: 'Globalization: A Very Short Introduction', author: 'Manfred Steger', price: 200, condition: 'Like New', description: 'Quick and easy read.', imageUrl: BOOK_PLACEHOLDER, seller: 'Vivaan', sellerPhone: '9234567896', university: 'Jawaharlal Nehru University' },
  { id: '21', title: 'Orientalism', author: 'Edward Said', price: 450, condition: 'Good', description: 'Foundational text.', imageUrl: BOOK_PLACEHOLDER, seller: 'Myra', sellerPhone: '9234567897', university: 'Jawaharlal Nehru University' },
  { id: '22', title: 'Social Research Methods', author: 'Alan Bryman', price: 800, condition: 'Acceptable', description: 'Cover is a bit worn, inside is perfect.', imageUrl: BOOK_PLACEHOLDER, seller: 'Aryan', sellerPhone: '9234567898', university: 'Jawaharlal Nehru University' },
  { id: '23', title: 'The Second Sex', author: 'Simone de Beauvoir', price: 550, condition: 'Like New', description: 'A must-read.', imageUrl: BOOK_PLACEHOLDER, seller: 'Kiara', sellerPhone: '9234567899', university: 'Jawaharlal Nehru University' },

  // IIT Bombay (10 new books)
  { id: '24', title: 'Concepts of Modern Physics', author: 'Arthur Beiser', price: 600, condition: 'Good', description: 'Standard text for physics majors.', imageUrl: BOOK_PLACEHOLDER, seller: 'Aarav', sellerPhone: '9345678900', university: 'Indian Institute of Technology Bombay' },
  { id: '25', title: 'Engineering Mechanics', author: 'S. Timoshenko', price: 750, condition: 'Like New', description: 'Excellent condition.', imageUrl: BOOK_PLACEHOLDER, seller: 'Anika', sellerPhone: '9345678901', university: 'Indian Institute of Technology Bombay' },
  { id: '26', title: 'Data Structures and Algorithms in Java', author: 'Robert Lafore', price: 850, condition: 'Good', description: 'Very helpful for CSE students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Reyansh', sellerPhone: '9345678902', university: 'Indian Institute of Technology Bombay' },
  { id: '27', title: 'Signals and Systems', author: 'Alan V. Oppenheim', price: 900, condition: 'Acceptable', description: 'A bit old but content is gold.', imageUrl: BOOK_PLACEHOLDER, seller: 'Zara', sellerPhone: '9345678903', university: 'Indian Institute of Technology Bombay' },
  { id: '28', title: 'Let Us C', author: 'Yashavant Kanetkar', price: 300, condition: 'Good', description: 'The best book to start with C.', imageUrl: BOOK_PLACEHOLDER, seller: 'Atharv', sellerPhone: '9345678904', university: 'Indian Institute of Technology Bombay' },
  { id: '29', title: 'An Introduction to Electrical Engineering', author: 'V.V. Sarma', price: 500, condition: 'Like New', description: 'First year EE textbook.', imageUrl: BOOK_PLACEHOLDER, seller: 'Eva', sellerPhone: '9345678905', university: 'Indian Institute of Technology Bombay' },
  { id: '30', title: 'Elements of Chemical Reaction Engineering', author: 'H. Scott Fogler', price: 1100, condition: 'Like New', description: 'Chem Engg core subject.', imageUrl: BOOK_PLACEHOLDER, seller: 'Sai', sellerPhone: '9345678906', university: 'Indian Institute of Technology Bombay' },
  { id: '31', title: 'Differential Equations', author: 'Shepley L. Ross', price: 450, condition: 'Acceptable', description: 'Lots of solved examples.', imageUrl: BOOK_PLACEHOLDER, seller: 'Diya', sellerPhone: '9345678907', university: 'Indian Institute of Technology Bombay' },
  { id: '32', title: 'Material Science and Engineering', author: 'William D. Callister Jr.', price: 950, condition: 'Good', description: 'Standard textbook for material science.', imageUrl: BOOK_PLACEHOLDER, seller: 'Leo', sellerPhone: '9345678908', university: 'Indian Institute of Technology Bombay' },
  { id: '33', title: 'Computer Networks', author: 'Andrew S. Tanenbaum', price: 800, condition: 'Like New', description: 'The definitive guide.', imageUrl: BOOK_PLACEHOLDER, seller: 'Mila', sellerPhone: '9345678909', university: 'Indian Institute of Technology Bombay' },

  // IIT Delhi (10 new books)
  { id: '34', title: 'Operating System Concepts', author: 'Silberschatz, Galvin, Gagne', price: 950, condition: 'Like New', description: 'The dinosaur book!', imageUrl: BOOK_PLACEHOLDER, seller: 'Ishan', sellerPhone: '9456789010', university: 'Indian Institute of Technology Delhi' },
  { id: '35', title: 'Advanced Engineering Mathematics', author: 'Erwin Kreyszig', price: 1000, condition: 'Good', description: 'Essential for all engineering branches.', imageUrl: BOOK_PLACEHOLDER, seller: 'Pari', sellerPhone: '9456789011', university: 'Indian Institute of Technology Delhi' },
  { id: '36', title: 'Fluid Mechanics', author: 'Frank M. White', price: 850, condition: 'Good', description: 'Great book for mechanical/civil.', imageUrl: BOOK_PLACEHOLDER, seller: 'Rudra', sellerPhone: '9456789012', university: 'Indian Institute of Technology Delhi' },
  { id: '37', title: 'VLSI Design', author: 'Pucknell and Eshraghian', price: 700, condition: 'Acceptable', description: 'Old edition but still relevant.', imageUrl: BOOK_PLACEHOLDER, seller: 'Aanya', sellerPhone: '9456789013', university: 'Indian Institute of Technology Delhi' },
  { id: '38', title: 'Digital Logic and Computer Design', author: 'M. Morris Mano', price: 550, condition: 'Good', description: 'Classic digital design book.', imageUrl: BOOK_PLACEHOLDER, seller: 'Krishna', sellerPhone: '9456789014', university: 'Indian Institute of Technology Delhi' },
  { id: '39', title: 'Thermodynamics: An Engineering Approach', author: 'Yunus A. Cengel', price: 1200, condition: 'Like New', description: 'Excellent condition with diagrams.', imageUrl: BOOK_PLACEHOLDER, seller: 'Shanaya', sellerPhone: '9456789015', university: 'Indian Institute of Technology Delhi' },
  { id: '40', title: 'Introduction to Automata Theory', author: 'Hopcroft, Motwani, Ullman', price: 900, condition: 'Good', description: 'Core CS subject.', imageUrl: BOOK_PLACEHOLDER, seller: 'Dhruv', sellerPhone: '9456789016', university: 'Indian Institute of Technology Delhi' },
  { id: '41', title: 'Concrete Technology', author: 'M.S. Shetty', price: 650, condition: 'Acceptable', description: 'For Civil Engineering students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Anvi', sellerPhone: '9456789017', university: 'Indian Institute of Technology Delhi' },
  { id: '42', title: 'Power Electronics', author: 'P.S. Bimbhra', price: 800, condition: 'Like New', description: 'The best book for power electronics.', imageUrl: BOOK_PLACEHOLDER, seller: 'Zain', sellerPhone: '9456789018', university: 'Indian Institute of Technology Delhi' },
  { id: '43', title: 'A Brief History of Time', author: 'Stephen Hawking', price: 300, condition: 'Good', description: 'For some light, inspiring reading.', imageUrl: BOOK_PLACEHOLDER, seller: 'Aditi', sellerPhone: '9456789019', university: 'Indian Institute of Technology Delhi' },

  // University of Mumbai (10 new books)
  { id: '44', title: 'Management Accounting', author: 'Khan and Jain', price: 600, condition: 'Like New', description: 'Prescribed for TYBCom.', imageUrl: BOOK_PLACEHOLDER, seller: 'Riya', sellerPhone: '9567890120', university: 'University of Mumbai' },
  { id: '45', title: 'Marketing Management', author: 'Philip Kotler', price: 900, condition: 'Good', description: 'The bible of marketing.', imageUrl: BOOK_PLACEHOLDER, seller: 'Rohan', sellerPhone: '9567890121', university: 'University of Mumbai' },
  { id: '46', title: 'Human Resource Management', author: 'K. Aswathappa', price: 700, condition: 'Good', description: 'Excellent for management students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Sia', sellerPhone: '9567890122', university: 'University of Mumbai' },
  { id: '47', title: 'Indian Contract Act, 1872', author: 'Bare Act', price: 200, condition: 'Acceptable', description: 'For law students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Vihaan', sellerPhone: '9567890123', university: 'University of Mumbai' },
  { id: '48', title: 'Financial Management', author: 'Prasanna Chandra', price: 850, condition: 'Like New', description: 'Perfect for finance majors.', imageUrl: BOOK_PLACEHOLDER, seller: 'Naina', sellerPhone: '9567890124', university: 'University of Mumbai' },
  { id: '49', title: 'Mass Communication in India', author: 'Keval J. Kumar', price: 400, condition: 'Good', description: 'A must-have for journalism students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Kabir', sellerPhone: '9567890125', university: 'University of Mumbai' },
  { id: '50', title: 'Introduction to Psychology', author: 'Morgan & King', price: 750, condition: 'Like New', description: 'Comprehensive guide for beginners.', imageUrl: BOOK_PLACEHOLDER, seller: 'Yash', sellerPhone: '9567890126', university: 'University of Mumbai' },
  { id: '51', title: 'Operations Research', author: 'Kanti Swarup', price: 650, condition: 'Acceptable', description: 'Some pages are dog-eared.', imageUrl: BOOK_PLACEHOLDER, seller: 'Ishita', sellerPhone: '9567890127', university: 'University of Mumbai' },
  { id: '52', title: 'The Constitution of India', author: 'P.M. Bakshi', price: 300, condition: 'Good', description: 'A handy reference.', imageUrl: BOOK_PLACEHOLDER, seller: 'Arnav', sellerPhone: '9567890128', university: 'University of Mumbai' },
  { id: '53', title: 'Business Economics - Micro', author: 'Manan Prakashan', price: 250, condition: 'Like New', description: 'Local publication for FYBCom.', imageUrl: BOOK_PLACEHOLDER, seller: 'Samaira', sellerPhone: '9567890129', university: 'University of Mumbai' },

  // University of Calcutta (10 new books)
  { id: '54', title: 'A History of English Literature', author: 'Edward Albert', price: 400, condition: 'Acceptable', description: 'Classic text, well-loved.', imageUrl: BOOK_PLACEHOLDER, seller: 'Ayan', sellerPhone: '9678901230', university: 'University of Calcutta' },
  { id: '55', title: 'Indian Philosophy, Vol. 1 & 2', author: 'S. Radhakrishnan', price: 1000, condition: 'Good', description: 'Set of two volumes.', imageUrl: BOOK_PLACEHOLDER, seller: 'Anika', sellerPhone: '9678901231', university: 'University of Calcutta' },
  { id: '56', title: 'Quantitative Aptitude', author: 'R.S. Aggarwal', price: 500, condition: 'Like New', description: 'Useful for competitive exams.', imageUrl: BOOK_PLACEHOLDER, seller: 'Rahul', sellerPhone: '9678901232', university: 'University of Calcutta' },
  { id: '57', title: 'Botany for Degree Students', author: 'A.C. Dutta', price: 650, condition: 'Good', description: 'For B.Sc. Botany students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Dia', sellerPhone: '9678901233', university: 'University of Calcutta' },
  { id: '58', title: 'Economic Development', author: 'Todaro and Smith', price: 800, condition: 'Like New', description: 'Core economics paper.', imageUrl: BOOK_PLACEHOLDER, seller: 'Neel', sellerPhone: '9678901234', university: 'University of Calcutta' },
  { id: '59', title: 'A book of Bengali Verse', author: 'Rabindranath Tagore', price: 300, condition: 'Good', description: 'Essential for Bengali dept.', imageUrl: BOOK_PLACEHOLDER, seller: 'Roshni', sellerPhone: '9678901235', university: 'University of Calcutta' },
  { id: '60', title: 'Physical Chemistry', author: 'Puri, Sharma, Pathania', price: 900, condition: 'Like New', description: 'In pristine condition.', imageUrl: BOOK_PLACEHOLDER, seller: 'Aditya', sellerPhone: '9678901236', university: 'University of Calcutta' },
  { id: '61', title: 'Principles of Genetics', author: 'Gardner, Simmons, Snustad', price: 750, condition: 'Acceptable', description: 'Slight water damage on the cover.', imageUrl: BOOK_PLACEHOLDER, seller: 'Tara', sellerPhone: '9678901237', university: 'University of Calcutta' },
  { id: '62', title: 'Introduction to the Constitution of India', author: 'D.D. Basu', price: 450, condition: 'Good', description: 'Well-known author.', imageUrl: BOOK_PLACEHOLDER, seller: 'Arin', sellerPhone: '9678901238', university: 'University of Calcutta' },
  { id: '63', title: 'Advanced Accountancy', author: 'S.N. Maheshwari', price: 700, condition: 'Like New', description: 'For commerce students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Ishani', sellerPhone: '9678901239', university: 'University of Calcutta' },

  // Anna University (10 new books)
  { id: '64', title: 'Engineering Graphics', author: 'K. V. Natarajan', price: 350, condition: 'Good', description: 'First year engineering essential.', imageUrl: BOOK_PLACEHOLDER, seller: 'Karthik', sellerPhone: '9789012340', university: 'Anna University' },
  { id: '65', title: 'Control Systems Engineering', author: 'I. J. Nagrath', price: 800, condition: 'Like New', description: 'For ECE/EEE students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Priya', sellerPhone: '9789012341', university: 'Anna University' },
  { id: '66', title: 'Design of Machine Elements', author: 'V. B. Bhandari', price: 900, condition: 'Good', description: 'Mechanical engineering core.', imageUrl: BOOK_PLACEHOLDER, seller: 'Suresh', sellerPhone: '9789012342', university: 'Anna University' },
  { id: '67', title: 'Data Structures using C', author: 'Reema Thareja', price: 550, condition: 'Acceptable', description: 'Local author, easy to understand.', imageUrl: BOOK_PLACEHOLDER, seller: 'Lakshmi', sellerPhone: '9789012343', university: 'Anna University' },
  { id: '68', title: 'Manufacturing Technology', author: 'P. N. Rao', price: 700, condition: 'Like New', description: 'Volume 1.', imageUrl: BOOK_PLACEHOLDER, seller: 'Ganesh', sellerPhone: '9789012344', university: 'Anna University' },
  { id: '69', title: 'Computer Architecture', author: 'John L. Hennessy', price: 1100, condition: 'Good', description: 'A must for CSE students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Deepa', sellerPhone: '9789012345', university: 'Anna University' },
  { id: '70', title: 'Professional Ethics in Engineering', author: 'M. Govindarajan', price: 250, condition: 'Good', description: 'Mandatory subject textbook.', imageUrl: BOOK_PLACEHOLDER, seller: 'Vignesh', sellerPhone: '9789012346', university: 'Anna University' },
  { id: '71', title: 'Structural Analysis', author: 'R. C. Hibbeler', price: 950, condition: 'Like New', description: 'For Civil Engineering.', imageUrl: BOOK_PLACEHOLDER, seller: 'Meenakshi', sellerPhone: '9789012347', university: 'Anna University' },
  { id: '72', title: 'Digital Signal Processing', author: 'John G. Proakis', price: 850, condition: 'Acceptable', description: 'Some pencil markings.', imageUrl: BOOK_PLACEHOLDER, seller: 'Ram', sellerPhone: '9789012348', university: 'Anna University' },
  { id: '73', title: 'A Textbook of Engineering Physics', author: 'M. N. Avadhanulu', price: 450, condition: 'Like New', description: 'As per syllabus.', imageUrl: BOOK_PLACEHOLDER, seller: 'Saranya', sellerPhone: '9789012349', university: 'Anna University' },

  // Manipal University Jaipur (10 new books)
  { id: '74', title: 'Object-Oriented Programming with C++', author: 'E. Balagurusamy', price: 500, condition: 'Good', description: 'Classic OOP textbook.', imageUrl: BOOK_PLACEHOLDER, seller: 'Ankit', sellerPhone: '9890123450', university: 'Manipal University Jaipur' },
  { id: '75', title: 'Hotel Management', author: 'S. C. Bagri', price: 650, condition: 'Like New', description: 'For hospitality students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Neha', sellerPhone: '9890123451', university: 'Manipal University Jaipur' },
  { id: '76', title: 'Introduction to Journalism', author: 'Carole Flemming', price: 700, condition: 'Good', description: 'Basics of journalism.', imageUrl: BOOK_PLACEHOLDER, seller: 'Rajat', sellerPhone: '9890123452', university: 'Manipal University Jaipur' },
  { id: '77', title: 'Database Management Systems', author: 'Raghu Ramakrishnan', price: 950, condition: 'Like New', description: 'The cow book!', imageUrl: BOOK_PLACEHOLDER, seller: 'Sakshi', sellerPhone: '9890123453', university: 'Manipal University Jaipur' },
  { id: '78', title: 'Fashion Sketchbook', author: 'Bina Abling', price: 800, condition: 'Acceptable', description: 'For fashion design students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Abhinav', sellerPhone: '9890123454', university: 'Manipal University Jaipur' },
  { id: '79', title: 'Architectural Graphics', author: 'Francis D. K. Ching', price: 1000, condition: 'Like New', description: 'Essential for architecture students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Tanya', sellerPhone: '9890123455', university: 'Manipal University Jaipur' },
  { id: '80', title: 'Business Law', author: 'N. D. Kapoor', price: 450, condition: 'Good', description: 'For BBA students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Mohit', sellerPhone: '9890123456', university: 'Manipal University Jaipur' },
  { id: '81', title: 'Biotechnology: Expanding Horizons', author: 'B. D. Singh', price: 850, condition: 'Like New', description: 'For biotech students.', imageUrl: BOOK_PLACEHOLDER, seller: 'Khushi', sellerPhone: '9890123457', university: 'Manipal University Jaipur' },
  { id: '82', title: 'Basic Electronics', author: 'V. K. Mehta', price: 400, condition: 'Acceptable', description: 'First year engineering book.', imageUrl: BOOK_PLACEHOLDER, seller: 'Parth', sellerPhone: '9890123458', university: 'Manipal University Jaipur' },
  { id: '83', title: 'The Elements of Style', author: 'Strunk & White', price: 200, condition: 'Good', description: 'A must-have for any student.', imageUrl: BOOK_PLACEHOLDER, seller: 'Muskan', sellerPhone: '9890123459', university: 'Manipal University Jaipur' },
];

const mockBundles: Bundle[] = [
  { id: 'b1', title: 'First Year Physics Pack', price: 1000, description: 'All you need for your first year physics courses.', imageUrl: BUNDLE_PLACEHOLDER, books: [mockBooks[0], mockBooks[2]], university: 'Indian Institute of Technology Bombay' }
];

const initialListings: Listing[] = [
  ...mockBooks.map((book): Listing => ({ type: ListingType.BOOK, data: book })),
  ...mockBundles.map((bundle): Listing => ({ type: ListingType.BUNDLE, data: bundle })),
];

type View = 'listings' | 'book-details' | 'cart';

const App: React.FC = () => {
  const [university, setUniversity] = useState<string | null>(localStorage.getItem('userUniversity'));
  const [listings, setListings] = useState<Listing[]>(initialListings);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'books' | 'bundles'>('books');
  const [view, setView] = useState<View>('listings');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [cart, setCart] = useState<Listing[]>([]);
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);

  const handleSelectUniversity = (uni: string) => {
    localStorage.setItem('userUniversity', uni);
    setUniversity(uni);
  };

  const handleViewBookDetails = (book: Book) => {
    setSelectedBook(book);
    setView('book-details');
  };

  const handleAddToCart = (listing: Listing) => {
    setCart(prevCart => [...prevCart, listing]);
    setView('cart');
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prevCart => prevCart.filter(item => item.data.id !== id));
  };

  const handleCreateListing = (newBook: Book) => {
    const newListing: Listing = { type: ListingType.BOOK, data: newBook };
    setListings(prev => [newListing, ...prev]);
  };

  const filteredListings = useMemo(() => {
    const universityFiltered = listings.filter(listing => listing.data.university === university);

    const tabFiltered = universityFiltered.filter(listing => {
        if (activeTab === 'books') return listing.type === ListingType.BOOK;
        if (activeTab === 'bundles') return listing.type === ListingType.BUNDLE;
        return true;
    });

    if (!searchTerm) return tabFiltered;
    
    return tabFiltered.filter(listing => {
      const lowerSearchTerm = searchTerm.toLowerCase();
      if (listing.type === ListingType.BOOK) {
        return (
          listing.data.title.toLowerCase().includes(lowerSearchTerm) ||
          listing.data.author.toLowerCase().includes(lowerSearchTerm)
        );
      }
      if (listing.type === ListingType.BUNDLE) {
        return listing.data.title.toLowerCase().includes(lowerSearchTerm);
      }
      return false;
    });
  }, [listings, searchTerm, activeTab, university]);

  if (!university) {
    return <UniversitySelection onUniversitySelect={handleSelectUniversity} />;
  }
  
  const renderContent = () => {
    switch(view) {
      case 'book-details':
        return selectedBook && <BookDetailView book={selectedBook} onBack={() => setView('listings')} onAddToCart={handleAddToCart} />;
      case 'cart':
        return <CartView cart={cart} onBack={() => setView('listings')} onRemoveItem={handleRemoveFromCart} />;
      case 'listings':
      default:
        return (
          <>
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
            <div className="flex justify-center gap-4 mb-8">
              <button
                onClick={() => setActiveTab('books')}
                className={`px-6 py-2 rounded-lg font-semibold transition-colors duration-300 ${
                  activeTab === 'books'
                    ? 'bg-brand-primary text-white shadow'
                    : 'bg-white text-brand-primary border border-brand-primary hover:bg-brand-light'
                }`}
              >
                Books
              </button>
              <button
                onClick={() => setActiveTab('bundles')}
                className={`px-6 py-2 rounded-lg font-semibold transition-colors duration-300 ${
                  activeTab === 'bundles'
                    ? 'bg-brand-primary text-white shadow'
                    : 'bg-white text-brand-primary border border-brand-primary hover:bg-brand-light'
                }`}
              >
                Bundles
              </button>
            </div>
            <ListingGrid listings={filteredListings} onViewBookDetails={handleViewBookDetails} onAddToCart={handleAddToCart} />
          </>
        );
    }
  }

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      <Header university={university} onCartClick={() => setView('cart')} onCreateClick={() => setCreateModalOpen(true)} cartItemCount={cart.length} />
      <main className="container mx-auto px-4 py-8">
        {renderContent()}
      </main>
      {isCreateModalOpen && <CreateListingModal onClose={() => setCreateModalOpen(false)} onCreate={handleCreateListing} />}
    </div>
  );
};

export default App;
import React, { useState } from 'react';
import { Menu, X, Coffee } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-stone-900 text-amber-50 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center space-x-2">
            <Coffee className="h-8 w-8 text-amber-500" />
            <span className="font-serif text-2xl font-bold tracking-wider">{BUSINESS_INFO.name}</span>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#home" className="hover:text-amber-500 transition-colors duration-200">Home</a>
            <a href="#menu" className="hover:text-amber-500 transition-colors duration-200">Menu</a>
            <a href="#reviews" className="hover:text-amber-500 transition-colors duration-200">Reviews</a>
            <a href="#contact" className="hover:text-amber-500 transition-colors duration-200">Contact</a>
            <a href="#book" className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-md transition-colors duration-200 font-bold">
              Order Online
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-amber-50 hover:text-white">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-stone-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 hover:bg-stone-700 rounded-md">Home</a>
            <a href="#menu" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 hover:bg-stone-700 rounded-md">Menu</a>
            <a href="#reviews" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 hover:bg-stone-700 rounded-md">Reviews</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 hover:bg-stone-700 rounded-md">Contact</a>
            <a href="#book" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 bg-amber-600 text-white rounded-md text-center mt-4">Order Online</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
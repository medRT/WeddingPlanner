import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-rose-600 font-semibold' : 'text-gray-700 hover:text-rose-500';
  };

  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-rose-600">Mariage Parfait</span>
          </Link>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={toggleMenu}
              className="text-gray-700 hover:text-rose-500 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
          
          {/* Desktop menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className={`${isActive('/')} transition duration-300`}>Accueil</Link>
            <Link to="/services" className={`${isActive('/services')} transition duration-300`}>Services</Link>
            <Link to="/providers" className={`${isActive('/providers')} transition duration-300`}>Prestataires</Link>
          </div>
          
          <div className="hidden md:flex space-x-4">
            <Link to="/login" className="px-4 py-2 text-rose-600 border border-rose-600 rounded-md hover:bg-rose-50 transition duration-300">Connexion</Link>
            <Link to="/register" className="px-4 py-2 bg-rose-600 text-white rounded-md hover:bg-rose-700 transition duration-300">Inscription</Link>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-4 pb-4">
            <Link to="/" className={`block ${isActive('/')} py-2`} onClick={toggleMenu}>Accueil</Link>
            <Link to="/services" className={`block ${isActive('/services')} py-2`} onClick={toggleMenu}>Services</Link>
            <Link to="/providers" className={`block ${isActive('/providers')} py-2`} onClick={toggleMenu}>Prestataires</Link>
            <div className="pt-4 flex flex-col space-y-2">
              <Link to="/login" className="px-4 py-2 text-center text-rose-600 border border-rose-600 rounded-md hover:bg-rose-50 transition duration-300" onClick={toggleMenu}>Connexion</Link>
              <Link to="/register" className="px-4 py-2 text-center bg-rose-600 text-white rounded-md hover:bg-rose-700 transition duration-300" onClick={toggleMenu}>Inscription</Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
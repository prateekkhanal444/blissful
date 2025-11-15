
import React, { useState } from 'react';
import type { View } from '../types';
import { CloseIcon, MenuIcon } from './Icons';

interface HeaderProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems: { view: View; label: string }[] = [
    { view: 'home', label: 'Home' },
    { view: 'gallery', label: 'Gallery' },
    { view: 'about', label: 'About' },
    { view: 'contact', label: 'Contact' },
    { view: 'admin', label: 'Admin' },
  ];

  const NavLink: React.FC<{ view: View; label: string }> = ({ view, label }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setIsMenuOpen(false);
      }}
      className={`px-4 py-2 text-sm font-medium transition-colors duration-300 ${
        currentView === view
          ? 'text-brand-cyan'
          : 'text-gray-300 hover:text-brand-light'
      }`}
    >
      {label}
    </button>
  );

  return (
    <header className="sticky top-0 z-50 bg-brand-dark/80 backdrop-blur-lg shadow-lg shadow-black/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <h1 
              onClick={() => setCurrentView('home')} 
              className="text-2xl font-bold tracking-wider text-brand-light cursor-pointer"
            >
              Blissful Memory <span className="text-brand-cyan">Photography</span>
            </h1>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <NavLink key={item.view} {...item} />
              ))}
            </div>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <a 
                 key={item.view}
                 onClick={() => {
                    setCurrentView(item.view);
                    setIsMenuOpen(false);
                  }}
                 className={`block px-3 py-2 rounded-md text-base font-medium ${
                    currentView === item.view 
                    ? 'bg-slate-700 text-brand-cyan' 
                    : 'text-gray-300 hover:bg-slate-800 hover:text-white'
                 }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

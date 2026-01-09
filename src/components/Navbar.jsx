import React, { useState } from 'react';
import Logo from "../assets/GrowPath_logo0.png"
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'COMPANY', href: '/aboutus' },
    { name: 'SERVICES', href: '/#services' },
    { name: 'CAREERS', href: '/career' },
    { name: 'PROJECTS', href: '/ourworks' },
    { name: 'BLOGS', href: '/blogs' },
    { name: 'CONTACT', href: '#contact' },
  ];
  

  return (
    <nav className="bg-transparent absolute w-full  top-0 z-50">
      <div className="mx-8 flex justify-between items-center">
        {/* Company Logo */}
        <div>
          <Link to="/" className="flex items-center space-x-2">
            <img src={Logo} alt="Company Logo" className="w-30 mt-2 rounded-full" />
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-gray-200 hover:text-white transition-colors duration-300 md:text-sm lg:text-lg font-medium"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button (Hamburger) */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
            {isMenuOpen ? (
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu (Dropdown/Sidebar) */}
      <div
        className={`fixed top-0 right-0 w-64 bg-gray-800 h-full shadow-lg p-5 transform transition-transform duration-300 ease-in-out md:hidden z-40 ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end mb-4">
          <button onClick={() => setIsMenuOpen(false)} className="text-white focus:outline-none">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex flex-col space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => setIsMenuOpen(false)} // Close menu on link click
              className="text-gray-300 hover:text-white transition-colors duration-300 text-lg font-medium border-b border-gray-700 pb-2"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Overlay to close menu when clicking outside */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-30 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}
    </nav>
  );
};

export default Navbar;
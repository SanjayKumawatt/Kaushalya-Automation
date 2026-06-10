import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import logo from "../assets/logo.png"

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Scroll optimization for a clean matte layout
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Exactly 5 mandated pages as per the upgraded content document
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Platform', path: '/platform' },
    { name: 'Features', path: '/features' },
    { name: 'The Company', path: '/company' },
    { name: 'Pilot Program', path: '/pilot' },
    { name: 'Reach Us', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white border-b border-gray-200/80 shadow-sm'
          : 'bg-[#fcfdfc] border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo & Full MCA Registered Company Name Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex flex-col justify-center group">
              <div className="flex items-center gap-2">
                <img src={logo} className='h-10' alt="" />
                
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link, index) => (
              <React.Fragment key={link.name}>
                <Link
                  to={link.path}
                  className={`text-sm font-medium transition-colors duration-150 ${
                    isActive(link.path)
                      ? 'text-[#008746]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {link.name}
                </Link>
                {/* Pattern avoidance separator */}
                {index < navLinks.length - 1 && (
                  <span className="text-gray-300 text-xs font-light select-none">·</span>
                )}
              </React.Fragment>
            ))}
          </nav>

          {/* Right Section CTA (Only Beta Access, No Fake Login) */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/pilot"
              className="bg-[#008746] text-white text-sm font-semibold px-5 py-2.5 rounded hover:bg-[#007039] transition-colors shadow-sm flex items-center gap-1.5"
            >
              Apply for Pilot Access
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              className="text-slate-600 hover:text-slate-900 focus:outline-none p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Toggle Navigation Menu</span>
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Layout with Framer Motion */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="md:hidden bg-white border-b border-gray-200 overflow-hidden shadow-lg"
          >
            <div className="px-4 pt-3 pb-6 space-y-1 sm:px-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block px-3 py-3 rounded-md text-base font-medium ${
                    isActive(link.path)
                      ? 'bg-emerald-50 text-[#008746]'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col">
                <Link
                  to="/pilot"
                  className="w-full text-center bg-[#008746] text-white font-medium py-2.5 rounded shadow-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Apply for Pilot Access
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
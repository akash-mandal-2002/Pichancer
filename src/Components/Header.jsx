import React, { useState, useRef, useEffect } from "react";
import { FaChevronDown, FaTools, FaInfoCircle, FaTag, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router";
import { RxHamburgerMenu, RxCross1 } from "react-icons/rx";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const mobileDropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const dropdownItems = [
    { path: "/image_crop", label: "Image Crop", icon: "🖼️" },
    { path: "/image_upscaler", label: "Image Upscaler", icon: "🔍" },
    { path: "/pdf_compressor", label: "PDF Compressor", icon: "📄" },
    { path: "/image_background", label: "Image Background", icon: "🎨" },
  ];

  const navItems = [
    { path: "/about", label: "About" },
    { path: "/pricing", label: "Pricing" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <header className="bg-white text-gray-800 shadow-lg sticky top-0 z-50 border-b border-gray-200">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center group"
            onClick={() => setMenuOpen(false)}
          >
            {/* <img 
              src={logo} 
              alt="Pichancer" 
              className="h-8 w-auto transition-transform group-hover:scale-105" 
            /> */}
            <span className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Pichancer
              </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            
            {/* Dropdown */}
            <div 
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button className="flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-medium group">
             
                <span>Tools</span>
                <FaChevronDown className={`text-xs transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Enhanced Dropdown Menu */}
              {dropdownOpen && (
                <div className="absolute left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in-0 zoom-in-95">
                  <div className="p-2">
                    <div className="px-3 py-2 mb-2 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-900">Editing Tools</p>
                      <p className="text-xs text-gray-500">Powerful tools for your media</p>
                    </div>
                    {dropdownItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="flex items-center space-x-3 px-3 py-3 rounded-lg hover:bg-blue-50 transition-colors duration-200 group"
                      >
                        <span className="text-lg">{item.icon}</span>
                        <span className="font-medium text-gray-700 group-hover:text-blue-600">
                          {item.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Other Navigation Items */}
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-medium group"
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}

            {/* Auth Buttons */}
            <div className="flex items-center space-x-4 ml-4">
              <Link to="/login">
                <button className="px-6 py-2 rounded-lg font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200">
                  Log in
                </button>
              </Link>
              <Link to="/signup">
                <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                  Sign up
                </button>
              </Link>
            </div>
          </nav>

          {/* Mobile Hamburger */}
          <button 
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {!menuOpen ? (
              <RxHamburgerMenu className="text-2xl text-gray-600" />
            ) : (
              <RxCross1 className="text-2xl text-gray-600" />
            )}
          </button>
        </div>

        {/* Mobile Slide Menu */}
        <div className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="py-4 space-y-2 border-t border-gray-200">
            
            {/* Mobile Dropdown */}
            <div ref={mobileDropdownRef} className="px-2">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center justify-between w-full px-3 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-medium"
              >
                <div className="flex items-center space-x-2">
                  <FaTools className="text-gray-600" />
                  <span>Tools</span>
                </div>
                <FaChevronDown className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <div className={`transition-all duration-300 ease-in-out overflow-hidden ${
                dropdownOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <div className="pl-6 py-2 space-y-1">
                  {dropdownItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => {
                        setMenuOpen(false);
                        setDropdownOpen(false);
                      }}
                      className="flex items-center space-x-3 px-3 py-3 rounded-lg hover:bg-blue-50 transition-colors duration-200"
                    >
                      <span className="text-lg">{item.icon}</span>
                      <span className="font-medium text-gray-700">{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile Navigation Items */}
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="flex items-center space-x-2 px-3 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-medium mx-2"
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}

            {/* Mobile Auth Buttons */}
            <div className="px-2 pt-4 space-y-3 border-t border-gray-200">
              <Link to="/login" onClick={() => setMenuOpen(false)}>
                <button className="w-full px-4 py-3 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors duration-200 border border-gray-300">
                  Log in
                </button>
              </Link>
              <Link to="/signup" onClick={() => setMenuOpen(false)}>
                <button className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium shadow-lg transform hover:scale-105 transition-all duration-200">
                  Sign up
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
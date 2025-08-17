'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isInHeroSection, setIsInHeroSection] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);
      
      // Check if we're in hero section (approximately first viewport height)
      const heroHeight = window.innerHeight * 0.8; // Adjust based on your hero section height
      setIsInHeroSection(scrollY < heroHeight);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Skills', href: '/skills' },
    { name: 'Contact', href: '/contact' },
  ];

  // Determine header visibility and classes based on scroll position and current page
  const getHeaderClasses = () => {
    if (pathname === '/' && isInHeroSection) {
      // On homepage hero section - transparent with white text (visible)
      return {
        header: `bg-transparent backdrop-blur-none translate-y-0 opacity-100`,
        logo: 'text-white',
        navItem: 'text-white/90 hover:text-white',
        activeNav: 'text-white',
        mobileButton: 'text-white hover:text-white',
      };
    } else {
      // Scrolled past hero or on other pages - visible with white background and black text
      return {
        header: isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200 translate-y-0 opacity-100' 
          : 'bg-white/80 backdrop-blur-sm border-b border-gray-200 translate-y-0 opacity-100',
        logo: 'text-black',
        navItem: 'text-gray-600 hover:text-black',
        activeNav: 'text-black',
        mobileButton: 'text-gray-600 hover:text-black',
      };
    }
  };

  const classes = getHeaderClasses();

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${classes.header}`}>
      <div className="container mx-auto px-4">
        <nav className="py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link 
              href="/" 
              className={`text-2xl font-light italic transition-all duration-300 hover-scale ${classes.logo}`}
            >
              Anas.Dev
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 hover-lift ${
                    pathname === item.href
                      ? classes.activeNav
                      : classes.navItem
                  }`}
                >
                  {item.name}
                  {pathname === item.href && (
                    <span className={`absolute inset-x-0 -bottom-1 h-0.5 ${
                      pathname === '/' && isInHeroSection 
                        ? 'bg-white' 
                        : 'bg-black'
                    } rounded-full animate-scale-in`} />
                  )}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`md:hidden relative p-2 transition-all duration-300 hover-scale ${classes.mobileButton}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="w-6 h-6 relative">
                <span
                  className={`absolute h-0.5 w-6 bg-current transform transition-all duration-300 ${
                    isMenuOpen ? 'rotate-45 top-3' : 'top-1'
                  }`}
                />
                <span
                  className={`absolute h-0.5 w-6 bg-current transition-all duration-300 ${
                    isMenuOpen ? 'opacity-0' : 'top-3'
                  }`}
                />
                <span
                  className={`absolute h-0.5 w-6 bg-current transform transition-all duration-300 ${
                    isMenuOpen ? '-rotate-45 top-3' : 'top-5'
                  }`}
                />
              </div>
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ${
              isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className={`pt-4 pb-2 space-y-1 animate-slide-down ${
              pathname === '/' && isInHeroSection 
                ? 'bg-black/10 rounded-lg mt-2' 
                : 'bg-white/10 border border-gray-200 rounded-lg mt-2'
            }`}>
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-3 rounded-lg text-base font-medium transition-all duration-300 hover-lift ${
                    pathname === item.href
                      ? pathname === '/' && isInHeroSection
                        ? 'bg-white/20 text-white'
                        : 'bg-gray-100 text-black'
                      : pathname === '/' && isInHeroSection
                      ? 'text-white/90 hover:bg-white/10 hover:text-white'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-black'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;

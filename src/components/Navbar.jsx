import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AiOutlineHome,
  AiOutlineUser,
  AiOutlineFundProjectionScreen,
  AiOutlineFileText,
  AiFillStar,
  AiOutlineMenu,
  AiOutlineClose,
} from 'react-icons/ai';
import { CgGitFork } from 'react-icons/cg';

const Navbar = () => {
  const [navCollapsed, setNavCollapsed] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/', icon: <AiOutlineHome className="inline-block mr-1.5 text-lg" /> },
    { name: 'About', path: '/about', icon: <AiOutlineUser className="inline-block mr-1.5 text-lg" /> },
    { name: 'Projects', path: '/project', icon: <AiOutlineFundProjectionScreen className="inline-block mr-1.5 text-lg" /> },
    { name: 'Resume', path: '/resume', icon: <AiOutlineFileText className="inline-block mr-1.5 text-lg" /> },
  ];

  const handleLinkClick = () => {
    setNavCollapsed(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-darkbg/85 backdrop-blur-md py-3 border-b border-accent/10 shadow-glow'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          onClick={handleLinkClick}
          className="text-2xl font-bold tracking-wider text-accent font-sans hover:scale-105 transition-transform"
          style={{ textShadow: '0 0 8px rgba(112, 240, 229, 0.4)' }}
        >
          NHB.
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={handleLinkClick}
                className={`relative font-medium py-1 px-2 text-[15px] transition-colors duration-300 hover:text-accent flex items-center ${
                  isActive ? 'text-accent' : 'text-gray-300'
                }`}
              >
                {link.icon}
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent shadow-[0_0_8px_#70f0e5]" />
                )}
              </Link>
            );
          })}

          {/* GitHub Star/Fork Button */}
          <a
            href="https://github.com/Hrushikesh15619848/my-portfolio"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 bg-accent/10 border border-accent/30 text-accent font-medium py-1.5 px-3.5 rounded hover:bg-accent hover:text-darkbg hover:shadow-glow-hover transition-all duration-300"
          >
            <CgGitFork className="text-[17px]" />
            <AiFillStar className="text-[16px]" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setNavCollapsed(!navCollapsed)}
          className="md:hidden text-accent text-2xl hover:scale-105 transition-transform"
          aria-label="Toggle navigation"
        >
          {navCollapsed ? <AiOutlineMenu /> : <AiOutlineClose />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-darkbg-dark/95 border-b border-accent/20 transition-all duration-300 overflow-hidden ${
          navCollapsed ? 'max-h-0 opacity-0' : 'max-h-[300px] opacity-100 py-4 shadow-glow'
        }`}
      >
        <div className="flex flex-col space-y-4 px-6">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={handleLinkClick}
                className={`font-medium py-2 text-[16px] transition-colors duration-300 flex items-center ${
                  isActive ? 'text-accent border-l-2 border-accent pl-2' : 'text-gray-300'
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            );
          })}

          <a
            href="https://github.com/Hrushikesh15619848/my-portfolio"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-accent/15 border border-accent/30 text-accent font-medium py-2 px-4 rounded w-fit hover:bg-accent hover:text-darkbg transition-all duration-300"
          >
            <CgGitFork /> Fork & <AiFillStar /> Star
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

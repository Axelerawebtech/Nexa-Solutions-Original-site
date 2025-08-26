import React, { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBarsStaggered } from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [toggleMenu, setToggleMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="navbar flex items-center w-full">
      <motion.nav
        className={`fixed flex top-10 left-1/2 transform -translate-x-1/2 w-full max-w-7xl px-6 py-4 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-md py-3 text-md w-full max-w-full sm:max-w-[90%] lg:max-w-[80%] xl:max-w-[89%] rounded-full"
            : "bg-transparent py-6"
        }`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ zIndex: 1000 }}
      >
        <div className="flex justify-between items-center w-full">
          {/* Logo */}
          <motion.div
            className="flex-shrink-0 cursor-pointer"
            animate={{ fontSize: scrolled ? "1.20rem" : "1.20rem" }}
          >
            <Link to='/'><img src='/logo-k7.png' className='w-20 h-full' alt='logo' /></Link>
          </motion.div>

          {/* Centered Desktop Menu */}
          <ul className="hidden md:flex flex-1 justify-center gap-6 text-lg font-medium">
            <li className="hover:text-[#1dacd6] cursor-pointer"><Link to='/'>Home</Link></li>
            <li className="hover:text-[#1dacd6] cursor-pointer"><Link to='/about-us'>About Us</Link></li>
            <li className="hover:text-[#1dacd6] cursor-pointer"><Link to='/services'>Services</Link></li>
            <li className="hover:text-[#1dacd6] cursor-pointer"><Link to='/contact-us'>Contact Us</Link></li>
          </ul>

          {/* Social Icons and Mobile Toggle */}
          <div className="flex items-center gap-4">
            {/* Desktop Social Icons */}
            <div className="hidden md:flex items-center gap-4">
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
                <div className="text-[#002e63] hover:text-[#1dacd6] text-lg cursor-pointer">
                  <FontAwesomeIcon icon={faInstagram} />
                </div>
              </a>
              <a href="https://wa.me/16186164671" target="_blank" rel="noopener noreferrer">
                <div className="text-[#002e63] hover:text-[#1dacd6] text-lg cursor-pointer">
                  <FontAwesomeIcon icon={faWhatsapp} />
                </div>
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button className="flex md:hidden" onClick={() => setToggleMenu(!toggleMenu)}>
              <FontAwesomeIcon icon={faBarsStaggered} className="text-black h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {toggleMenu && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-3/4 left-0 flex flex-col w-full mt-4 md:hidden"
          >
            <ul className="flex flex-col gap-4 text-lg font-medium bg-white shadow-md p-4 rounded-lg">
              <li className="hover:text-[#1dacd6] cursor-pointer"><Link to='/'>Home</Link></li>
              <li className="hover:text-[#1dacd6] cursor-pointer"><Link to='/about-us'>About Us</Link></li>
              <li className="hover:text-[#1dacd6] cursor-pointer"><Link to='/services'>Services</Link></li>
              <li className="hover:text-[#1dacd6] cursor-pointer"><Link to='/contact-us'>Contact Us</Link></li>

              {/* Mobile Social Icons */}
              <div className="flex justify-center gap-4 mt-4">
                <div className="text-[#002e63] hover:text-[#1dacd6] text-lg cursor-pointer">
                  <FontAwesomeIcon icon={faInstagram} />
                </div>
                <div className="text-[#002e63] hover:text-[#1dacd6] text-lg cursor-pointer">
                  <FontAwesomeIcon icon={faWhatsapp} />
                </div>
              </div>
            </ul>
          </motion.div>
        )}
      </motion.nav>
    </div>
  );
};

export default Navbar;

// import React, { useState, useEffect } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Menu, X } from 'lucide-react';

// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const location = useLocation();

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   useEffect(() => {
//     setIsMenuOpen(false);
//   }, [location]);

//   const navLinks = [
//     { name: 'Home', path: '/' },
//     { name: 'About', path: '/about' },
//     { name: 'Services', path: '/services' },
//     { name: 'Products', path: '/products' },
//     { name: 'Contact', path: '/contact' },
//   ];

//   return (
//     <motion.header
//       initial={{ y: -100 }}
//       animate={{ y: 0 }}
//       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//         isScrolled
//           ? 'bg-white/95 backdrop-blur-md shadow-lg'
//           : 'bg-white shadow-md' // Changed from 'bg-transparent' to 'bg-white'
//       }`}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center py-4">
//           {/* Logo */}
//           <Link to="/" className="flex items-center space-x-3">
//             <img
//               src="/logo.png"
//               alt="Qubixa Logo"
//               className="h-14 w-auto"
//             />
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex items-center space-x-8">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.path}
//                 to={link.path}
//                 className={`font-sora font-medium transition-colors duration-300 hover:text-primary-600 relative ${
//                   location.pathname === link.path
//                     ? 'text-primary-600'
//                     : 'text-neutral-800' // Always use dark text since background is always white
//                 }`}
//               >
//                 {link.name}
//                 {location.pathname === link.path && (
//                   <motion.span
//                     layoutId="activeLink"
//                     className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary-600"
//                   />
//                 )}
//               </Link>
//             ))}
//             <Link
//               to="/contact"
//               className="bg-primary-600 text-white px-6 py-2 rounded-full font-sora font-medium hover:bg-primary-700 transition-colors duration-300"
//             >
//               Get Started
//             </Link>
//           </nav>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             className="md:hidden p-2 rounded-lg transition-colors text-neutral-800" // Always use dark text
//           >
//             {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       <AnimatePresence>
//         {isMenuOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: 'auto' }}
//             exit={{ opacity: 0, height: 0 }}
//             className="md:hidden bg-white border-t"
//           >
//             <div className="px-4 py-6 space-y-4">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.path}
//                   to={link.path}
//                   className={`block font-sora font-medium py-2 transition-colors duration-300 ${
//                     location.pathname === link.path
//                       ? 'text-primary-600'
//                       : 'text-neutral-800 hover:text-primary-600'
//                   }`}
//                 >
//                   {link.name}
//                 </Link>
//               ))}
//               <Link
//                 to="/contact"
//                 className="block w-full text-center bg-primary-600 text-white px-6 py-3 rounded-full font-sora font-medium hover:bg-primary-700 transition-colors duration-300 mt-4"
//               >
//                 Get Started
//               </Link>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.header>
//   );
// };

// export default Header;


import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, ChevronRight } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const handleBrochureDownload = () => {
    // Path to your brochure file in public folder
    const brochureUrl = '/QubixaTech Updated Brochure.pdf'; // Change this to your actual file name
    const link = document.createElement('a');
    link.href = brochureUrl;
    link.download = 'QubixaTech Updated Brochure.pdf'; // Name of the downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Products', path: '/products' },
    { name: 'Brochure', path: '/brochure', isDownload: true },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-white shadow-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img
              src="/logo.png"
              alt="Qubixa Logo"
              className="h-14 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              link.isDownload ? (
                <button
                  key={link.path}
                  onClick={handleBrochureDownload}
                  className="font-sora font-medium transition-colors duration-300 hover:text-primary-600 relative text-neutral-800 flex items-center gap-2"
                >
                  <Download size={16} />
                  {link.name}
                </button>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-sora font-medium transition-colors duration-300 hover:text-primary-600 relative ${
                    location.pathname === link.path
                      ? 'text-primary-600'
                      : 'text-neutral-800'
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <motion.span
                      layoutId="activeLink"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary-600"
                    />
                  )}
                </Link>
              )
            ))}
            <Link
              to="/contact"
              className="inline-flex items-center group relative h-12 pl-5 pr-6 font-sora font-bold transition duration-300 overflow-hidden rounded-full"
            >
              <span className="relative z-10 flex items-center text-green-800 group-hover:text-white">
                Contact
                <ChevronRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <span className="absolute left-0 top-0 h-12 w-12 rounded-full bg-green-200 transition-all duration-300 group-hover:w-full group-hover:rounded-full group-hover:bg-gradient-to-r group-hover:from-green-600 group-hover:to-emerald-600"></span>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg transition-colors text-neutral-800"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                link.isDownload ? (
                  <button
                    key={link.path}
                    onClick={handleBrochureDownload}
                    className="w-full text-left font-sora font-medium py-2 transition-colors duration-300 text-neutral-800 hover:text-primary-600 flex items-center gap-2"
                  >
                    <Download size={16} />
                    {link.name}
                  </button>
                ) : (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block font-sora font-medium py-2 transition-colors duration-300 ${
                      location.pathname === link.path
                        ? 'text-primary-600'
                        : 'text-neutral-800 hover:text-primary-600'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              ))}
              <Link
                to="/contact"
                className="inline-flex items-center justify-center group relative h-12 pl-5 pr-6 font-sora font-bold transition duration-300 overflow-hidden rounded-full w-full"
              >
                <span className="relative z-10 flex items-center text-green-800 group-hover:text-white">
                  Contact
                  <ChevronRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <span className="absolute left-0 top-0 h-12 w-12 rounded-full bg-green-200 transition-all duration-300 group-hover:w-full group-hover:rounded-full group-hover:bg-gradient-to-r group-hover:from-green-600 group-hover:to-emerald-600"></span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
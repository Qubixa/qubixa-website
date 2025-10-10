import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook, ChevronUp } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const footerLinks = {
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Our Services', path: '/services' },
      { name: 'Products', path: '/products' },
      { name: 'Contact', path: '/contact' },
    ],
    services: [
      { name: 'Web Development', path: '/services#web' },
      { name: 'Desktop Apps', path: '/services#desktop' },
      { name: 'Backend Development', path: '/services#backend' },
      { name: 'Consulting', path: '/services#consulting' },
    ],
  };

  const socialLinks = [
    { 
      icon: Linkedin, 
      href: 'https://linkedin.com/company/qubixatech', 
      label: 'LinkedIn' 
    },
    { 
      icon: Instagram, 
      href: 'https://www.instagram.com/qubixatech?utm_source=qr&igsh=MTZrcW5kcGE1bTV4eA==', 
      label: 'Instagram' 
    },
    { 
      icon: Facebook, 
      href: 'https://www.facebook.com/qubixatech/', 
      label: 'Facebook' 
    },
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-50 to-slate-100 text-gray-800 border-t border-slate-200 relative">
      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: isVisible ? 1 : 0, 
          scale: isVisible ? 1 : 0 
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 left-8 z-50 bg-emerald-600 text-white p-3 rounded-full shadow-lg hover:bg-emerald-700 transition-colors duration-300"
        aria-label="Scroll to top"
      >
        <ChevronUp size={24} />
      </motion.button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <Link to="/" className="flex items-center space-x-3 mb-6">
                <img
                  src="/logo.png"
                  alt="Qubixa Logo"
                  className="h-14 w-auto"
                />
              </Link>
              <p className="font-sora text-gray-600 mb-6 leading-relaxed">
                Transforming business challenges into digital success through
                innovative software solutions. We craft intelligent applications
                that solve real-world problems.
              </p>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="font-syne font-semibold text-lg mb-6 text-gray-900">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="font-sora text-gray-600 hover:text-emerald-600 transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-syne font-semibold text-lg mb-6 text-gray-900">Services</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="font-sora text-gray-600 hover:text-emerald-600 transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-syne font-semibold text-lg mb-6 text-gray-900">Contact Info</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Mail size={18} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-sora text-sm font-medium text-gray-900">Email</p>
                    <a 
                      href="mailto:sales@qubixatech.com" 
                      className="font-sora text-sm text-gray-600 hover:text-emerald-600 transition-colors duration-300"
                    >
                      sales@qubixatech.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone size={18} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-sora text-sm font-medium text-gray-900">Phone</p>
                    <a 
                      href="tel:+918369690693" 
                      className="font-sora text-sm text-gray-600 hover:text-emerald-600 transition-colors duration-300"
                    >
                      +91 8369690693
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin size={18} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-sora text-sm font-medium text-gray-900">Location</p>
                    <p className="font-sora text-sm text-gray-600">
                      Mumbai, India
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-300 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-sora text-gray-500 text-sm">
              © {currentYear} Qubixa. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-gray-500 hover:text-emerald-600 transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


// import React from 'react';
// import { Link } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from 'lucide-react';

// const Footer = () => {
//   const currentYear = new Date().getFullYear();

//   const footerLinks = {
//     company: [
//       { name: 'About Us', path: '/about' },
//       { name: 'Our Services', path: '/services' },
//       { name: 'Products', path: '/products' },
//       { name: 'Contact', path: '/contact' },
//     ],
//     products: [
//       { name: 'Qubixa Asset Pro', path: '/products#asset-pro' },
//       { name: 'Qubixa Speech Pro', path: '/products#speech-pro' },
//       { name: 'AuditEase', path: '/products#auditease' },
//       { name: 'Student Hub', path: '/products#student-hub' },
//     ],
//     services: [
//       { name: 'Web Development', path: '/services#web' },
//       { name: 'Desktop Apps', path: '/services#desktop' },
//       { name: 'Backend Development', path: '/services#backend' },
//       { name: 'Consulting', path: '/services#consulting' },
//     ],
//   };

//   const socialLinks = [
//     { 
//       icon: Linkedin, 
//       href: 'https://linkedin.com/company/qubixatech', 
//       label: 'LinkedIn' 
//     },
//     { 
//       icon: Instagram, 
//       href: 'https://www.instagram.com/qubixatech?utm_source=qr&igsh=MTZrcW5kcGE1bTV4eA==', 
//       label: 'Instagram' 
//     },
//     { 
//       icon: Facebook, 
//       href: 'https://www.facebook.com/qubixatech/', 
//       label: 'Facebook' 
//     },
//   ];

//   return (
//     <footer className="bg-gradient-to-br from-slate-50 to-slate-100 text-gray-800 border-t border-slate-200">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Main Footer Content */}
//         <div className="py-16">
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
//             {/* Company Info */}
//             <div className="lg:col-span-2">
//               <Link to="/" className="flex items-center space-x-3 mb-6">
//                 <img
//                   src="/logo.png"
//                   alt="Qubixa Logo"
//                   className="h-12 w-auto"
//                 />
//               </Link>
//               <p className="font-sora text-gray-600 mb-6 leading-relaxed">
//                 Transforming business challenges into digital success through
//                 innovative software solutions. We craft intelligent applications
//                 that solve real-world problems.
//               </p>
//               <div className="space-y-3">
//                 <div className="flex items-center space-x-3">
//                   <Mail size={18} className="text-emerald-600" />
//                   <span className="font-sora text-sm text-gray-700">sales@qubixatech.com</span>
//                 </div>
//                 <div className="flex items-center space-x-3">
//                   <Phone size={18} className="text-emerald-600" />
//                   <span className="font-sora text-sm text-gray-700">+91 8369690693</span>
//                 </div>
//                 <div className="flex items-center space-x-3">
//                   <MapPin size={18} className="text-emerald-600" />
//                   <span className="font-sora text-sm text-gray-700">Mumbai, India</span>
//                 </div>
//               </div>
//             </div>

//             {/* Company Links */}
//             <div>
//               <h3 className="font-syne font-semibold text-lg mb-6 text-gray-900">Company</h3>
//               <ul className="space-y-3">
//                 {footerLinks.company.map((link) => (
//                   <li key={link.path}>
//                     <Link
//                       to={link.path}
//                       className="font-sora text-gray-600 hover:text-emerald-600 transition-colors duration-300"
//                     >
//                       {link.name}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Products */}
//             <div>
//               <h3 className="font-syne font-semibold text-lg mb-6 text-gray-900">Products</h3>
//               <ul className="space-y-3">
//                 {footerLinks.products.map((link) => (
//                   <li key={link.path}>
//                     <Link
//                       to={link.path}
//                       className="font-sora text-gray-600 hover:text-emerald-600 transition-colors duration-300"
//                     >
//                       {link.name}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Services */}
//             <div>
//               <h3 className="font-syne font-semibold text-lg mb-6 text-gray-900">Services</h3>
//               <ul className="space-y-3">
//                 {footerLinks.services.map((link) => (
//                   <li key={link.path}>
//                     <Link
//                       to={link.path}
//                       className="font-sora text-gray-600 hover:text-emerald-600 transition-colors duration-300"
//                     >
//                       {link.name}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Footer */}
//         <div className="border-t border-slate-300 py-8">
//           <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
//             <p className="font-sora text-gray-500 text-sm">
//               © {currentYear} Qubixa. All rights reserved.
//             </p>
//             <div className="flex items-center space-x-6">
//               {socialLinks.map((social) => (
//                 <motion.a
//                   key={social.label}
//                   href={social.href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   whileHover={{ scale: 1.1 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="text-gray-500 hover:text-emerald-600 transition-colors duration-300"
//                   aria-label={social.label}
//                 >
//                   <social.icon size={20} />
//                 </motion.a>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
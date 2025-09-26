import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Our Services', path: '/services' },
      { name: 'Products', path: '/products' },
      { name: 'Contact', path: '/contact' },
    ],
    products: [
      { name: 'Qubixa Asset Pro', path: '/products#asset-pro' },
      { name: 'Qubixa Speech Pro', path: '/products#speech-pro' },
      { name: 'AuditEase', path: '/products#auditease' },
      { name: 'Student Hub', path: '/products#student-hub' },
    ],
    services: [
      { name: 'Web Development', path: '/services#web' },
      { name: 'Desktop Apps', path: '/services#desktop' },
      { name: 'Backend Development', path: '/services#backend' },
      { name: 'Consulting', path: '/services#consulting' },
    ],
  };

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'GitHub' },
  ];

  return (
    <footer className="bg-neutral-900 text-white">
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
                  className="h-12 w-auto"
                />
              </Link>
              <p className="font-sora text-neutral-300 mb-6 leading-relaxed">
                Transforming business challenges into digital success through
                innovative software solutions. We craft intelligent applications
                that solve real-world problems.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail size={18} className="text-primary-400" />
                  <span className="font-sora text-sm">info@qubixa.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone size={18} className="text-primary-400" />
                  <span className="font-sora text-sm">+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin size={18} className="text-primary-400" />
                  <span className="font-sora text-sm">Mumbai, India</span>
                </div>
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="font-syne font-semibold text-lg mb-6">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="font-sora text-neutral-300 hover:text-primary-400 transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <h3 className="font-syne font-semibold text-lg mb-6">Products</h3>
              <ul className="space-y-3">
                {footerLinks.products.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="font-sora text-neutral-300 hover:text-primary-400 transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-syne font-semibold text-lg mb-6">Services</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="font-sora text-neutral-300 hover:text-primary-400 transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        {/* <div className="border-t border-neutral-800 py-12">
          <div className="max-w-lg mx-auto text-center">
            <h3 className="font-syne font-semibold text-xl mb-4">
              Stay Updated
            </h3>
            <p className="font-sora text-neutral-300 mb-6">
              Subscribe to our newsletter for the latest updates and insights.
            </p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 font-sora"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-300 font-sora font-medium"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div> */}

        {/* Bottom Footer */}
        <div className="border-t border-neutral-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-sora text-neutral-400 text-sm">
              © {currentYear} Qubixa. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-neutral-400 hover:text-primary-400 transition-colors duration-300"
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
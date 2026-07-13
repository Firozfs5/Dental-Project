import React from 'react';
import { FaTooth, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-accent text-gray-300 pt-20 pb-10 border-t border-gray-800">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 text-2xl font-bold text-white mb-6">
              <FaTooth className="text-primary text-3xl" />
              <span>Shri Balaji Dental</span>
            </a>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Providing premium, comprehensive, and compassionate dental care to ensure your smile remains bright and healthy.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <FaFacebookF />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <FaTwitter />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <FaInstagram />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Doctor</a></li>
              <li><a href="#treatments" className="hover:text-primary transition-colors">Our Treatments</a></li>
              <li><a href="#reviews" className="hover:text-primary transition-colors">Patient Reviews</a></li>
              <li><a href="#location" className="hover:text-primary transition-colors">Clinic Location</a></li>
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li><a href="#treatments" className="hover:text-primary transition-colors">Teeth Cleaning</a></li>
              <li><a href="#treatments" className="hover:text-primary transition-colors">Root Canal</a></li>
              <li><a href="#treatments" className="hover:text-primary transition-colors">Dental Implants</a></li>
              <li><a href="#treatments" className="hover:text-primary transition-colors">Smile Makeover</a></li>
              <li><a href="#treatments" className="hover:text-primary transition-colors">Teeth Whitening</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">📍</span>
                <span>123 Healthcare Avenue, Medical District, Bangalore 560001</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary">📞</span>
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary">✉️</span>
                <span>care@shribalajidental.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Shri Balaji Dental Clinic. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

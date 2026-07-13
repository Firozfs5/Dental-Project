import React from 'react';
import { FaTooth, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#0B1120] text-gray-300 pt-24 pb-8 border-t border-gray-800/50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-4">
            <a href="#home" className="flex items-center gap-2.5 text-2xl font-bold text-white mb-6 group">
              <div className="bg-primary/20 p-2.5 rounded-xl group-hover:bg-primary transition-colors duration-300">
                <FaTooth className="text-primary group-hover:text-white transition-colors duration-300 text-2xl" />
              </div>
              <span className="font-heading">Shri Balaji Dental</span>
            </a>
            <p className="text-gray-400 mb-8 leading-relaxed max-w-sm">
              Providing premium, comprehensive, and compassionate dental care to ensure your smile remains bright, healthy, and confident.
            </p>
            <div className="flex gap-4">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 hover:-translate-y-1">
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="text-white text-lg font-bold font-heading mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Doctor', 'Our Treatments', 'Gallery', 'Patient Reviews'].map((link) => (
                <li key={link}>
                  <a href={`#${link.split(' ')[link.split(' ').length - 1].toLowerCase()}`} className="text-gray-400 hover:text-primary transition-colors duration-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-2">
            <h4 className="text-white text-lg font-bold font-heading mb-6">Our Services</h4>
            <ul className="space-y-4">
              {['Teeth Cleaning', 'Root Canal', 'Dental Implants', 'Smile Makeover', 'Teeth Whitening'].map((service) => (
                <li key={service}>
                  <a href="#treatments" className="text-gray-400 hover:text-primary transition-colors duration-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h4 className="text-white text-lg font-bold font-heading mb-6">Contact Info</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-4 text-gray-400 hover:text-white transition-colors">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                  <FaMapMarkerAlt className="text-primary" />
                </div>
                <span className="mt-2">123 Healthcare Avenue, Medical District, Bangalore 560001</span>
              </li>
              <li className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                  <FaPhoneAlt className="text-primary" />
                </div>
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                  <FaEnvelope className="text-primary" />
                </div>
                <span>care@shribalajidental.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800/50 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Shri Balaji Dental Clinic. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

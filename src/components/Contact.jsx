import React from 'react';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-secondary relative">
      <div className="absolute inset-0 bg-primary/5 clip-path-slant z-0"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-12 bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100">

          {/* Contact Information */}
          <div className="lg:col-span-2 bg-gradient-to-br from-primary to-primary-dark p-10 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
            {/* Decorative background circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-2xl translate-y-1/3 -translate-x-1/3"></div>

            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold font-heading mb-4">Get in Touch</h3>
              <p className="text-primary-light mb-12">
                We'd love to hear from you. Book an appointment or reach out with any questions.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl group-hover:bg-white group-hover:text-primary transition-all duration-300">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <p className="text-sm text-primary-light mb-1">Call Us</p>
                    <p className="font-semibold text-lg">+91 80950 34241</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl group-hover:bg-white group-hover:text-primary transition-all duration-300">
                    <FaWhatsapp />
                  </div>
                  <div>
                    <p className="text-sm text-primary-light mb-1">WhatsApp</p>
                    <p className="font-semibold text-lg">+91 80950 34241</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl group-hover:bg-white group-hover:text-primary transition-all duration-300">
                    <FaEnvelope />
                  </div>
                  <div>
                    <p className="text-sm text-primary-light mb-1">Email</p>
                    <p className="font-semibold text-lg">care@shribalajidental.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 p-10 md:p-12">
            <h3 className="text-3xl md:text-4xl font-bold font-heading text-accent mb-8">Book an Appointment</h3>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">How can we help?</label>
                <textarea
                  rows="4"
                  placeholder="Briefly describe your dental issue or preferred treatment..."
                  className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 transition-all transform hover:-translate-y-1"
              >
                Send Request
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;

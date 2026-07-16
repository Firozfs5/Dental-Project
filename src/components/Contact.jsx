import React from 'react';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight, FiCalendar } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const Contact = () => {
  const navigate = useNavigate();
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

          {/* Contact Form / CTA */}
          <div className="lg:col-span-3 p-10 md:p-12 flex flex-col justify-center">
            <div className="bg-primary/5 w-16 h-16 rounded-2xl flex items-center justify-center text-primary mb-6">
              <FiCalendar className="text-3xl" aria-hidden="true" />
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold font-heading text-accent mb-4">
              Ready for a Brighter Smile?
            </h3>
            
            <p className="text-gray-500 text-lg mb-10 max-w-md">
              Skip the wait and schedule your visit online. Our dedicated booking portal makes it easy to choose your preferred date and time.
            </p>

            <button
              onClick={() => navigate('/book-appointment')}
              className="group w-full md:w-auto inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white font-bold py-4 px-8 rounded-xl shadow-[0_8px_20px_rgba(14,165,233,0.3)] hover:shadow-[0_10px_25px_rgba(14,165,233,0.4)] transition-all duration-300 transform hover:-translate-y-1 text-lg"
              aria-label="Go to booking page"
            >
              Book an Appointment Now
              <FiArrowRight className="text-xl group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </button>
            
            <div className="mt-8 flex items-center gap-4 text-sm text-gray-500 border-t border-gray-100 pt-8">
                <div className="flex -space-x-3">
                    <img className="w-10 h-10 rounded-full border-2 border-white shadow-sm" src="https://ui-avatars.com/api/?name=Patient+1&background=random" alt="Patient avatar" />
                    <img className="w-10 h-10 rounded-full border-2 border-white shadow-sm" src="https://ui-avatars.com/api/?name=Patient+2&background=random" alt="Patient avatar" />
                    <img className="w-10 h-10 rounded-full border-2 border-white shadow-sm" src="https://ui-avatars.com/api/?name=Patient+3&background=random" alt="Patient avatar" />
                </div>
                <p>Join 500+ happy patients who booked online this month.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;

import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaClock, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const Location = () => {
  return (
    <section id="location" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-heading text-accent mb-6"
          >
            Visit Our <span className="text-gradient">Clinic</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg"
          >
            Conveniently located in the heart of the city with modern amenities and a relaxing environment.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">

          {/* Contact & Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1 space-y-6 flex flex-col justify-between"
          >
            <div className="bg-secondary p-8 rounded-3xl border border-gray-100 shadow-sm flex-1">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary text-2xl shadow-md mb-6">
                <FaMapMarkerAlt />
              </div>
              <h3 className="text-xl font-bold font-heading text-accent mb-4">Clinic Address</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Shri Balaji Dental Clinic<br />
                HD complex, opp. Shishkarani School,<br />
                Manchegowdana koppalu, Mahadeshwara Badavane Layout,<br />
                Mysuru, Karnataka 570016
              </p>
              <a
                href="https://maps.app.goo.gl/xEmWyTSkwi4DvEYt6"
                target="_blank"
                rel="noreferrer"
                className="inline-block bg-white text-primary border border-primary/20 hover:border-primary hover:bg-primary hover:text-white px-6 py-2.5 rounded-xl font-semibold transition-all shadow-sm"
              >
                Get Directions
              </a>
            </div>

            <div className="bg-secondary p-8 rounded-3xl border border-gray-100 shadow-sm">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary text-2xl shadow-md mb-6">
                <FaClock />
              </div>
              <h3 className="text-xl font-bold font-heading text-accent mb-4">Working Hours</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex justify-between border-b border-gray-200 pb-2">
                  <span>Monday - Saturday</span>
                  <span className="font-semibold text-accent">9:00 AM - 8:00 PM</span>
                </li>
                <li className="flex justify-between pt-1">
                  <span>Sunday</span>
                  <span className="font-semibold text-red-500">Prior Appointments Only</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Google Map Embed */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 bg-gray-200 rounded-3xl overflow-hidden min-h-[400px] lg:min-h-full relative shadow-inner border border-gray-100"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31180.57566980849!2d76.57932043075559!3d12.344571494347065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb1bf770ea7c695%3A0x244cc7f0db258f74!2sShri%20Balaji%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1783757550970!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '100%', position: 'absolute', inset: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Clinic Location"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Location;

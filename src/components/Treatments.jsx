import React from 'react';
import { motion } from 'framer-motion';
import t1 from '../assets/t1.png';
import t2 from '../assets/t2.png';
import t3 from '../assets/t3.png';
import t4 from '../assets/t4.png';
import t5 from '../assets/t5.png';
import t6 from '../assets/t6.png';
import t7 from '../assets/t7.png';
import t8 from '../assets/t8.png';



const Treatments = () => {
  const treatments = [
    {
      title: 'Teeth Cleaning',
      description: 'Professional plaque removal and polishing for a brighter, healthier smile.',
      image: t1
    },
    {
      title: 'Dental X-Rays',
      description: 'Advanced digital imaging for precise diagnosis and treatment planning.',
      image: t2
    },
    {
      title: 'Root Canal',
      description: 'Painless endodontic therapy to save severely damaged or infected teeth.',
      image: t3
    },
    {
      title: 'Dental Fillings',
      description: 'Tooth-colored composite restorations to repair cavities and decay seamlessly.',
      image: t4
    },
    {
      title: 'Tooth Extraction',
      description: 'Safe and comfortable removal of problematic or wisdom teeth.',
      image: t5
    },
    {
      title: 'Dental Implants',
      description: 'Permanent, natural-looking replacements for missing teeth.',
      image: t6
    },
    {
      title: 'Braces & Aligners',
      description: 'Orthodontic solutions including invisible aligners for perfectly straight teeth.',
      image: t7
    },
    {
      title: 'Teeth Whitening',
      description: 'Advanced laser whitening treatments for an instantly radiant smile.',
      image: t8
    }
  ];

  return (
    <section id="treatments" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-heading text-accent mb-6"
          >
            Our <span className="text-gradient">Premium Treatments</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg"
          >
            We offer a comprehensive range of dental services using the latest technology to ensure your absolute comfort and satisfaction.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatments.map((treatment, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group rounded-3xl overflow-hidden bg-secondary border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="h-56 overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 duration-300"></div>
                <img
                  src={treatment.image}
                  alt={treatment.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6 bg-white relative z-20 -mt-4 mx-4 mb-4 rounded-2xl shadow-sm border border-gray-50 group-hover:-translate-y-2 transition-transform duration-300">
                <h3 className="text-xl font-bold font-heading text-accent mb-2">{treatment.title}</h3>
                <p className="text-gray-600 text-sm">{treatment.description}</p>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <a href="#contact" className="text-primary font-semibold text-sm hover:text-primary-dark transition-colors flex items-center gap-1">
                    Learn More <span className="text-lg">→</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Treatments;

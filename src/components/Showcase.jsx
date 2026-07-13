import React from 'react';
import { motion } from 'framer-motion';
import { FaTeethOpen, FaStar, FaMapMarkerAlt, FaPhoneAlt, FaCalendarCheck } from 'react-icons/fa';
import reviewimg from '../assets/review.png';

const Showcase = () => {
  const cards = [
    {
      id: 1,
      title: 'Expert Treatments',
      description: 'Comprehensive dental care tailored for your smile.',
      icon: <FaTeethOpen className="text-4xl text-primary" />,
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=600&auto=format&fit=crop',
      link: '#treatments'
    },
    {
      id: 2,
      title: 'Patient Reviews',
      description: 'Read what our happy patients have to say.',
      icon: <FaStar className="text-4xl text-yellow-500" />,
      image: reviewimg,
      link: '#reviews'

    },
    {
      id: 3,
      title: 'Our Location',
      description: 'Conveniently located with modern facilities.',
      icon: <FaMapMarkerAlt className="text-4xl text-red-500" />,
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=600&auto=format&fit=crop',
      link: '#location'
    },
    {
      id: 4,
      title: 'Easy Appointments',
      description: 'Book your visit quickly and easily.',
      icon: <FaCalendarCheck className="text-4xl text-green-500" />,
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=600&auto=format&fit=crop',
      link: '#contact'
    }
  ];

  return (
    <section className="py-20 bg-white relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-heading text-accent mb-4"
          >
            Discover <span className="text-gradient">Our Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Explore everything we have to offer, from top-tier treatments to an excellent patient experience.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <motion.a
              href={card.link}
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group block bg-secondary rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-accent/20 group-hover:bg-transparent transition-colors z-10 duration-300"></div>
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6 relative bg-white">
                <div className="absolute -top-10 right-6 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform z-20">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold font-heading text-accent mb-2 group-hover:text-primary transition-colors">{card.title}</h3>
                <p className="text-gray-600 text-sm">{card.description}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Showcase;

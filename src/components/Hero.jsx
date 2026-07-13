import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarCheck, FaUserMd, FaStar } from 'react-icons/fa';
import { BsArrowRight } from 'react-icons/bs';
import introImage from '../assets/intro.png';

const Hero = () => {
  const floatingCards = [
    { icon: <FaUserMd className="text-primary text-xl" />, text: "Experienced Dentist" },
    { icon: <FaStar className="text-yellow-500 text-xl" />, text: "Top Rated" },
  ];

  const floatingAnimation = {
    y: [-5, 5],
    transition: { duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-[#F8FAFC]">
      {/* Minimalist Abstract Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-primary/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] bg-blue-300/15 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-20 w-full grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Text Content */}
        <div className="max-w-2xl z-20">
          {/* Elegant Tag */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-8"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
            <span className="text-sm font-semibold text-gray-700 tracking-wide uppercase">Premium Dental Care</span>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-[4.5rem] font-extrabold text-accent leading-[1.1] mb-6 font-heading tracking-tight"
          >
            A Beautiful Smile <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Begins Here</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg md:text-xl text-gray-500 mb-10 leading-relaxed max-w-lg font-light"
          >
            Experience world-class dentistry in a luxurious environment. We are dedicated to transforming smiles with advanced, pain-free treatments.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-5"
          >
            <a href="#contact" className="group bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center gap-3 hover:bg-primary-dark transition-all duration-300 shadow-[0_8px_30px_rgba(14,165,233,0.3)] hover:shadow-[0_12px_40px_rgba(14,165,233,0.4)] hover:-translate-y-1">
              <FaCalendarCheck className="text-xl" />
              Book Appointment
            </a>
            <a href="#treatments" className="group bg-white text-accent border border-gray-200 px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center gap-3 hover:border-gray-300 hover:bg-gray-50 transition-all duration-300 shadow-sm hover:-translate-y-1">
              Explore Treatments
              <BsArrowRight className="text-xl group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 60, damping: 20, delay: 0.2 }}
          className="relative hidden lg:flex justify-end items-center h-[650px] w-full"
        >
          {/* Main Portrait */}
          <div className="relative w-[450px] h-[580px] rounded-[3rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-[8px] border-white z-10">
            <div className="absolute inset-0 bg-gradient-to-t from-accent/20 to-transparent z-10 mix-blend-multiply"></div>
            <img
              src={introImage}
              alt="Premium Dental Care"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Floating Cards around image */}
          {floatingCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", delay: 0.6 + (index * 0.15), duration: 0.8 }}
              className={`absolute z-20 ${index === 0 ? 'top-20 -left-6' : 'bottom-24 -left-10'}`}
            >
              <motion.div
                animate={floatingAnimation}
                style={{ animationDelay: `${index * 0.5}s` }}
                className="bg-white/90 backdrop-blur-xl border border-white/60 rounded-2xl p-4 flex items-center gap-4 shadow-[0_15px_35px_rgba(0,0,0,0.06)]"
              >
                <div className="bg-gray-50 p-3 rounded-full border border-gray-100">
                  {card.icon}
                </div>
                <span className="font-semibold text-sm text-gray-800 pr-2">{card.text}</span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

      </div>

      {/* Smooth Wave Transition at Bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
        <svg className="relative block w-full h-[60px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" fill="#ffffff"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;

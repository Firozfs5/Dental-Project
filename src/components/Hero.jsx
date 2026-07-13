import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaStar, FaTooth, FaUserMd } from 'react-icons/fa';
import introImage from '../assets/intro.png';

const Hero = () => {
  const floatingCards = [
    { icon: <FaUserMd className="text-primary text-xl" />, text: "Experienced Dentist" },
    { icon: <FaCheckCircle className="text-green-500 text-xl" />, text: "Safe Treatment" },
    { icon: <FaTooth className="text-blue-500 text-xl" />, text: "Modern Equipment" },
    { icon: <FaStar className="text-yellow-500 text-xl" />, text: "Patient Satisfaction" },
  ];

  const floatingAnimation = {
    y: [-5, 5],
    transition: {
      duration: 3,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut"
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-[#F8FAFC]">
      {/* Elegant Mesh Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[100px] opacity-80"></div>
        <div className="absolute top-40 -left-40 w-[500px] h-[500px] rounded-full bg-blue-300/10 blur-[100px] opacity-70"></div>
        <div className="absolute -bottom-40 right-20 w-[600px] h-[600px] rounded-full bg-teal-100/30 blur-[100px] opacity-60"></div>
        <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 70, damping: 20, duration: 1 }}
          className="max-w-2xl z-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/80 backdrop-blur-md text-primary font-medium rounded-full mb-8 border border-white/60 shadow-[0_4px_15px_rgba(0,0,0,0.03)]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
            Welcome to Shri Balaji Dental Clinic
          </motion.div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-accent leading-[1.1] mb-6 tracking-tight">
            Your Smile <br className="hidden md:block" /> Deserves the <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-light to-blue-400 drop-shadow-sm">Best Dental Care</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-500 mb-10 leading-relaxed font-light max-w-lg">
            Experience premium dental care in a comfortable, modern environment. Dr. Sampath Kumar H.P is dedicated to giving you a healthy, beautiful smile.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="relative overflow-hidden group bg-gradient-to-r from-primary to-blue-500 text-white px-8 py-4 rounded-full font-semibold shadow-[0_8px_30px_rgb(14,165,233,0.3)] transition-all flex items-center justify-center gap-2"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              <span className="relative z-10">Book Appointment</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#about"
              className="bg-white/80 backdrop-blur-md hover:bg-white text-accent border border-gray-200/50 px-8 py-4 rounded-full font-semibold shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all flex items-center justify-center"
            >
              Learn More
            </motion.a>
          </div>
        </motion.div>

        {/* Image & Floating Elements */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 60, damping: 20, delay: 0.2 }}
          className="relative hidden lg:flex justify-end items-center h-[700px] w-full"
        >
          {/* Main Portrait */}
          <div className="relative w-[480px] h-[600px] rounded-[3rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-[10px] border-white/70 backdrop-blur-sm z-10">
            <div className="absolute inset-0 bg-gradient-to-t from-accent/30 to-transparent z-10 mix-blend-multiply"></div>
            <img
              src={introImage}
              alt="Premium Dental Care"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Floating Cards */}
          {floatingCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", delay: 0.6 + (index * 0.15), duration: 0.8 }}
              className={`absolute z-20
                ${index === 0 ? 'top-20 -left-12' : ''}
                ${index === 1 ? 'top-1/2 -right-8' : ''}
                ${index === 2 ? 'bottom-32 -left-8' : ''}
                ${index === 3 ? '-bottom-4 right-20' : ''}
              `}
            >
              <motion.div
                animate={floatingAnimation}
                style={{
                  animationDelay: `${index * 0.5}s`
                }}
                className="bg-white/90 backdrop-blur-xl border border-white/60 rounded-2xl p-4 flex items-center gap-4 shadow-[0_15px_35px_rgba(0,0,0,0.06)]"
              >
                <div className="bg-gradient-to-br from-white to-gray-50 p-3 rounded-full shadow-inner border border-gray-100">
                  {card.icon}
                </div>
                <span className="font-semibold text-sm text-gray-800 pr-2">{card.text}</span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

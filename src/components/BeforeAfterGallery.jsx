import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

import whiteningBefore from '../assets/whitening_before_1783967154231.png';
import whiteningAfter from '../assets/whitening_after_1783967164189.png';
import makeoverBefore from '../assets/makeover_before_1783967251757.png';
import makeoverAfter from '../assets/makeover_after_1783967261195.png';
import veneersBefore from '../assets/veneers_before_1783967270447.png';
import veneersAfter from '../assets/veneers_after_1783967281158.png';
import bracesBefore from '../assets/braces_before_1783967174680.png';
import bracesAfter from '../assets/braces_after_1783967185387.png';
import cleaningBefore from '../assets/cleaning_before_1783967291553.png';
import cleaningAfter from '../assets/cleaning_after_1783967299979.png';

const treatments = [
  {
    id: 1,
    title: 'Teeth Whitening',
    description: 'Professional teeth whitening for a brighter, more confident smile in just one session.',
    beforeImg: whiteningBefore,
    afterImg: whiteningAfter,
  },
  {
    id: 2,
    title: 'Smile Makeover',
    description: 'A complete transformation tailored to your facial aesthetics for a perfect, harmonious smile.',
    beforeImg: makeoverBefore,
    afterImg: makeoverAfter,
  },
  {
    id: 3,
    title: 'Porcelain Veneers',
    description: 'Custom-made, ultra-thin shells designed to cover the front surface of teeth to improve your appearance.',
    beforeImg: veneersBefore,
    afterImg: veneersAfter,
  },
  {
    id: 4,
    title: 'Braces / Orthodontics',
    description: 'Straighten your teeth and improve your bite with our comprehensive orthodontic treatments.',
    beforeImg: bracesBefore,
    afterImg: bracesAfter,
  },
  {
    id: 5,
    title: 'Dental Cleaning',
    description: 'Professional plaque and tartar removal for healthier gums and a cleaner, fresher mouth.',
    beforeImg: cleaningBefore,
    afterImg: cleaningAfter,
  },
];

const ComparisonSlider = ({ treatment }) => {
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <div className="relative w-full aspect-[4/3] md:aspect-[16/9] rounded-2xl overflow-hidden shadow-xl bg-gray-100 group">
      {/* Before Image (Background) */}
      <img 
        src={treatment.beforeImg} 
        alt="Before Treatment" 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        loading="lazy"
      />
      
      {/* Before Label */}
      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-sm font-semibold z-10 pointer-events-none tracking-wide shadow-sm">
        Before
      </div>

      {/* After Image (Foreground/Clipped) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img 
          src={treatment.afterImg} 
          alt="After Treatment" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          style={{ width: '100%', height: '100%', maxWidth: 'none' }}
          loading="lazy"
        />
      </div>
      
      {/* After Label */}
      <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-sm font-semibold z-10 pointer-events-none tracking-wide shadow-sm">
        After
      </div>

      {/* Slider Line & Handle Visuals */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white pointer-events-none z-20 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.5)]"
        style={{ left: `calc(${sliderPosition}% - 2px)` }}
      >
        <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-xl flex items-center justify-center text-primary border-2 border-white ring-4 ring-primary/20 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
          <FaChevronLeft className="w-3 h-3 md:w-3.5 md:h-3.5 mr-1 text-primary-dark" />
          <FaChevronRight className="w-3 h-3 md:w-3.5 md:h-3.5 text-primary-dark" />
        </div>
      </div>

      {/* Invisible Range Input for Native Interaction */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={(e) => setSliderPosition(e.target.value)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30 m-0"
        aria-label={`Comparison slider for ${treatment.title}`}
      />
    </div>
  );
};

const BeforeAfterGallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % treatments.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + treatments.length) % treatments.length);
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="before-after-gallery">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -right-[5%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute top-[60%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-accent mb-6 font-heading">
            See the Smile <span className="text-primary">Transformation</span>
          </h2>
          <p className="text-lg md:text-xl text-accent/70 max-w-2xl mx-auto">
            Drag the slider to compare our patients' before and after treatment results.
          </p>
        </motion.div>

        <div className="relative bg-secondary p-4 sm:p-6 md:p-8 rounded-[32px] shadow-sm border border-gray-100">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="flex flex-col gap-8 md:gap-10"
            >
              <ComparisonSlider treatment={treatments[currentIndex]} />
              
              <div className="text-center px-4">
                <h3 className="text-2xl md:text-3xl font-bold text-accent mb-3">
                  {treatments[currentIndex].title}
                </h3>
                <p className="text-base md:text-lg text-accent/70 max-w-2xl mx-auto mb-8">
                  {treatments[currentIndex].description}
                </p>
                <button className="bg-primary text-white px-8 py-3.5 rounded-full font-semibold text-lg hover:bg-primary-dark transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1">
                  Book Appointment
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none px-2 sm:-mx-6">
            <button 
              onClick={handlePrev}
              className="pointer-events-auto bg-white w-12 h-12 md:w-14 md:h-14 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center justify-center text-accent hover:text-primary hover:scale-110 transition-all duration-300 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/50"
              aria-label="Previous treatment"
            >
              <FaChevronLeft className="w-5 h-5 md:w-6 md:h-6 ml-[-2px]" />
            </button>
            <button 
              onClick={handleNext}
              className="pointer-events-auto bg-white w-12 h-12 md:w-14 md:h-14 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center justify-center text-accent hover:text-primary hover:scale-110 transition-all duration-300 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/50"
              aria-label="Next treatment"
            >
              <FaChevronRight className="w-5 h-5 md:w-6 md:h-6 mr-[-2px]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterGallery;

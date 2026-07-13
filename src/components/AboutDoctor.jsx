import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Counter = ({ end, label, suffix = '+' }) => {
  const [count, setCount] = useState(0);
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.5, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start > end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 16);
    }
  }, [inView, end]);

  return (
    <div ref={ref} className="text-center p-4">
      <div className="text-4xl md:text-5xl font-extrabold text-primary mb-2 font-heading">
        {count}{suffix}
      </div>
      <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">{label}</div>
    </div>
  );
};

const AboutDoctor = () => {
  return (
    <section id="about" className="py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="grid md:grid-cols-2 lg:grid-cols-5">
            
            {/* Image Section */}
            <div className="lg:col-span-2 relative h-96 md:h-auto">
              <img 
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop" 
                alt="Dr. Sampath Kumar H.P"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent/80 to-transparent flex items-end p-8">
                <div className="text-white">
                  <h3 className="text-3xl font-bold font-heading mb-1">Dr. Sampath Kumar H.P</h3>
                  <p className="text-primary-light font-medium text-lg">BDS - Chief Dental Surgeon</p>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="lg:col-span-3 p-8 md:p-12 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold font-heading text-accent mb-6">Expert Care You Can Trust</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  With extensive experience in modern dentistry, Dr. Sampath Kumar H.P is committed to providing top-quality dental care. Specializing in advanced treatments, he ensures that every patient receives personalized attention in a comfortable and safe environment.
                </p>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Our clinic combines state-of-the-art technology with compassionate care to deliver beautiful, healthy smiles for you and your family.
                </p>

                {/* Counters */}
                <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-8">
                  <Counter end={5000} label="Patients Treated" />
                  <Counter end={100} label="Happy Smiles" suffix="%" />
                  <Counter end={15} label="Years Experience" />
                </div>
              </motion.div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutDoctor;

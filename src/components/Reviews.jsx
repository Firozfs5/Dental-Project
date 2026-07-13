import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

import 'swiper/css';
import 'swiper/css/pagination';

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: 'Knvssk Rajesh',
      text: "Dr.Sampath is an excellent dentist. With his expertise he makes sure that the patient gets permanent solution and the issue doesn't recur.",
      rating: 5,
      image: "https://lh3.googleusercontent.com/a-/ALV-UjXubW6pXphwA-4X8AuQl_MhYA6X9PYfcRlcldbshK4gT4iv4ewU=w36-h36-p-rp-mo-br100"
    },
    {
      id: 2,
      name: 'Vyshak',
      text: 'Probably, one and only best clinic in the city. I had been to other clinics but never ever experienced 100% satisfaction as much as at Balaji dental clinic.',
      rating: 5,
      image: 'https://lh3.googleusercontent.com/a-/ALV-UjUn7ZVOToehKIibiBgZLkRJONN-_nrMSl4_wBgMXl7_PpPtNpv0WQ=w36-h36-p-rp-mo-ba12-br100'
    },
    {
      id: 3,
      name: 'Roshan',
      text: 'Entirely comfortable dental experience. I was warmly greeted by the friendly reception staff and the dental professionals are outstanding.',
      rating: 5,
      image: "https://lh3.googleusercontent.com/a-/ALV-UjVT3ZD8oJJJ4iFZXS7xMbery_Xz0U53WGnLqw475Qd3n-HJLVtx=w36-h36-p-rp-mo-ba12-br100"
    },
    {
      id: 4,
      name: 'Sajad Hussain',
      text: 'I had a comprehensive dental exam, followed by a thorough cleaning and some dental work and i must say the results are fantastic.',
      rating: 5,
      image: 'https://lh3.googleusercontent.com/a-/ALV-UjUlvwbfFE1c0eWERNb86dCSpAhMAtjoORd5AqOdUs_OQiz1ogv_=w36-h36-p-rp-mo-ba12-br100'
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-secondary relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-heading text-accent mb-6"
          >
            What Our <span className="text-gradient">Patients Say</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg"
          >
            Don't just take our word for it. Read the experiences of our valued patients.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: true }}
            className="pb-16"
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.id}>
                <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-100 h-full flex flex-col relative mt-8">
                  <div className="absolute -top-6 left-8 bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
                    <FaQuoteLeft className="text-xl" />
                  </div>

                  <div className="flex gap-1 mb-6 mt-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400 text-lg" />
                    ))}
                  </div>

                  <p className="text-gray-600 mb-8 flex-grow italic leading-relaxed">
                    "{review.text}"
                  </p>

                  <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-50">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                    />
                    <div>
                      <h4 className="font-bold font-heading text-accent">{review.name}</h4>
                      <p className="text-sm text-gray-500">Verified Patient</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>

      {/* Custom styles for Swiper pagination */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .swiper-pagination-bullet { background-color: #cbd5e1; opacity: 1; }
        .swiper-pagination-bullet-active { background-color: #0EA5E9; }
      `}} />
    </section>
  );
};

export default Reviews;

import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiHome, FiCalendar, FiUser, FiClock, FiActivity, FiHash } from 'react-icons/fi';

const AppointmentSuccess = () => {
  const location = useLocation();
  const appointmentDetails = location.state?.appointmentDetails;

  // Redirect to home if accessed without booking data
  if (!appointmentDetails) {
    return <Navigate to="/" replace />;
  }

  const { patientName, treatment, appointmentDate, appointmentTime, id } = appointmentDetails;

  // Format date nicely (optional)
  const formattedDate = new Date(appointmentDate).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-secondary py-24 relative flex items-center justify-center">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-primary/5 rounded-b-[100px] md:rounded-b-[200px] -z-10"></div>
      
      <div className="container mx-auto px-4 relative z-10 max-w-2xl">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-primary/5 border border-gray-100 text-center"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 15, stiffness: 200, delay: 0.2 }}
            className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <FiCheckCircle className="text-5xl" />
          </motion.div>
          
          <h1 className="text-3xl md:text-4xl font-bold font-heading text-accent mb-3">
            Appointment Confirmed!
          </h1>
          <p className="text-gray-600 mb-8 text-lg">
            Your appointment request has been submitted successfully. We look forward to seeing you.
          </p>

          {/* Details Card */}
          <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left border border-gray-100">
            <h3 className="text-lg font-heading font-semibold text-accent mb-4 border-b border-gray-200 pb-2">
              Booking Details
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-white p-2 rounded-lg text-primary shadow-sm">
                  <FiHash />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Appointment ID</p>
                  <p className="text-accent font-semibold">{id}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 bg-white p-2 rounded-lg text-primary shadow-sm">
                  <FiUser />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Patient Name</p>
                  <p className="text-accent font-semibold">{patientName}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 bg-white p-2 rounded-lg text-primary shadow-sm">
                  <FiActivity />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Treatment</p>
                  <p className="text-accent font-semibold">{treatment}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 bg-white p-2 rounded-lg text-primary shadow-sm">
                  <FiCalendar />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Date</p>
                  <p className="text-accent font-semibold">{formattedDate}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 bg-white p-2 rounded-lg text-primary shadow-sm">
                  <FiClock />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Time</p>
                  <p className="text-accent font-semibold">{appointmentTime}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/"
              className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-accent font-semibold py-3.5 px-6 rounded-xl transition-colors flex-1"
            >
              <FiHome /> Return Home
            </Link>
            <Link 
              to="/book-appointment"
              className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-3.5 px-6 rounded-xl shadow-md shadow-primary/20 transition-all flex-1"
            >
              <FiCalendar /> Book Another
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AppointmentSuccess;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { bookAppointment } from '../../services/appointmentService';
import { FiCheckCircle, FiAlertCircle, FiLoader, FiCalendar, FiClock, FiUser, FiPhone, FiMail, FiAlignLeft, FiChevronDown } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const treatments = [
  'General Consultation',
  'Teeth Cleaning',
  'Root Canal',
  'Tooth Extraction',
  'Dental Fillings',
  'Dental Implants',
  'Braces',
  'Teeth Whitening',
  'Smile Makeover',
  'Other'
];

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM'
];

const BookAppointment = () => {
  const [formData, setFormData] = useState({
    patientName: '',
    phone: '',
    email: '',
    age: '',
    gender: '',
    treatment: '',
    appointmentDate: '',
    appointmentTime: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' }); // 'success' or 'error'
  const [showToast, setShowToast] = useState(false);
  const navigate = useNavigate();

  const getTodayDate = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleTimeSelect = (time) => {
    setFormData((prev) => ({ ...prev, appointmentTime: time }));
    if (errors.appointmentTime) {
      setErrors((prev) => ({ ...prev, appointmentTime: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.patientName.trim()) newErrors.patientName = 'Full Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone Number is required';
    if (!formData.treatment) newErrors.treatment = 'Please select a treatment';
    if (!formData.appointmentDate) newErrors.appointmentDate = 'Please select a date';
    if (!formData.appointmentTime) newErrors.appointmentTime = 'Please select a time slot';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ type: '', message: '' });
    
    if (!validate()) {
        const firstErrorField = document.querySelector('.border-red-500');
        if(firstErrorField) {
            firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    }

    setIsSubmitting(true);
    try {
      const result = await bookAppointment(formData);
      
      setShowToast(true);
      
      // Delay to show toast, then redirect to success page
      setTimeout(() => {
        navigate('/appointment-success', {
          state: {
            appointmentDetails: { ...formData, id: result.id }
          }
        });
      }, 1500);

    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: error.type === 'SLOT_UNAVAILABLE' 
          ? error.message 
          : 'Failed to book appointment. Please check your internet connection and try again.'
      });
      setIsSubmitting(false); // Only toggle false on error to prevent re-click during redirect
    } 
  };



  return (
    <div className="min-h-screen bg-secondary py-24 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-primary/5 rounded-b-[100px] md:rounded-b-[200px] -z-10"></div>
      
      <div className="container mx-auto px-4 md:px-8 max-w-4xl relative z-10">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-accent mb-4">
            Book Your <span className="text-primary">Appointment</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Schedule your dental consultation with Dr. Sampath Kumar H.P in just a few simple steps.
          </p>
        </motion.div>

        {/* Main Form Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-3xl shadow-xl shadow-primary/5 border border-gray-100 overflow-hidden relative"
        >
          {submitStatus.type === 'error' && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-red-50 p-4 border-l-4 border-red-500 flex items-start gap-3"
            >
              <FiAlertCircle className="text-red-500 text-xl flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-red-800 font-medium">Error</h3>
                <p className="text-red-600 text-sm mt-1">{submitStatus.message}</p>
              </div>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="p-6 md:p-10 space-y-8">
            
            {/* 1. Patient Information */}
            <section>
              <h2 className="text-xl font-heading font-semibold text-accent mb-6 flex items-center gap-2 border-b border-gray-100 pb-3">
                <FiUser className="text-primary" /> Patient Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label htmlFor="patientName" className="text-sm font-medium text-gray-700">Full Name <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FiUser className="text-gray-400" aria-hidden="true" />
                    </div>
                    <input 
                      type="text" 
                      id="patientName"
                      name="patientName"
                      value={formData.patientName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={`w-full pl-11 pr-4 py-3 bg-gray-50 border ${errors.patientName ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-primary'} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                    />
                  </div>
                  {errors.patientName && <p className="text-red-500 text-xs mt-1">{errors.patientName}</p>}
                </div>

                <div className="space-y-1">
                  <label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FiPhone className="text-gray-400" aria-hidden="true" />
                    </div>
                    <input 
                      type="tel" 
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className={`w-full pl-11 pr-4 py-3 bg-gray-50 border ${errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-primary'} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                    />
                  </div>
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>

                <div className="space-y-1">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FiMail className="text-gray-400" aria-hidden="true" />
                    </div>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="age" className="text-sm font-medium text-gray-700">Age</label>
                    <input 
                      type="number" 
                      id="age"
                      name="age"
                      value={formData.age}
                      onChange={handleChange}
                      placeholder="e.g. 32"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="gender" className="text-sm font-medium text-gray-700">Gender</label>
                    <div className="relative">
                        <select 
                        id="gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none transition-all"
                        >
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                            <FiChevronDown className="text-gray-400" />
                        </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Treatment Selection */}
            <section>
              <h2 className="text-xl font-heading font-semibold text-accent mb-6 flex items-center gap-2 border-b border-gray-100 pb-3">
                <FiAlignLeft className="text-primary" /> Treatment Required <span className="text-red-500 text-sm ml-1">*</span>
              </h2>
              <label htmlFor="treatment" className="sr-only">Treatment Required</label>
              <div className="relative">
                <select 
                  id="treatment"
                  name="treatment"
                  value={formData.treatment}
                  onChange={handleChange}
                  className={`w-full px-4 py-4 bg-gray-50 border ${errors.treatment ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-primary'} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent appearance-none text-base transition-all`}
                >
                  <option value="">-- Select Treatment --</option>
                  {treatments.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-5 flex items-center pointer-events-none">
                  <FiChevronDown className="text-gray-500 text-lg" />
                </div>
              </div>
              {errors.treatment && <p className="text-red-500 text-xs mt-1">{errors.treatment}</p>}
            </section>

            {/* 3. Date & Time */}
            <section>
              <h2 className="text-xl font-heading font-semibold text-accent mb-6 flex items-center gap-2 border-b border-gray-100 pb-3">
                <FiCalendar className="text-primary" /> Schedule
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Date Picker */}
                <div className="space-y-3">
                  <label htmlFor="appointmentDate" className="text-sm font-medium text-gray-700">Select Date <span className="text-red-500">*</span></label>
                  <input 
                    type="date" 
                    id="appointmentDate"
                    name="appointmentDate"
                    value={formData.appointmentDate}
                    min={getTodayDate()}
                    onChange={handleChange}
                    className={`w-full px-4 py-4 bg-gray-50 border ${errors.appointmentDate ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-primary'} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all cursor-pointer`}
                  />
                  {errors.appointmentDate && <p className="text-red-500 text-xs mt-1">{errors.appointmentDate}</p>}
                </div>

                {/* Time Slots */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <FiClock className="text-gray-400" aria-hidden="true" /> Select Time <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-3" role="group" aria-label="Select Time Slot">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => handleTimeSelect(time)}
                        aria-pressed={formData.appointmentTime === time}
                        className={`py-2 px-1 text-sm font-medium rounded-lg border transition-all duration-300 ${
                          formData.appointmentTime === time
                            ? 'bg-primary border-primary text-white shadow-md shadow-primary/20 transform scale-105'
                            : 'bg-white border-gray-200 text-gray-600 hover:border-primary/50 hover:bg-primary/5'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                  {errors.appointmentTime && <p className="text-red-500 text-xs mt-1">{errors.appointmentTime}</p>}
                </div>
              </div>
            </section>

            {/* 4. Notes */}
            <section>
              <h2 className="text-xl font-heading font-semibold text-accent mb-4 flex items-center gap-2 border-b border-gray-100 pb-3">
                <FiAlignLeft className="text-primary" /> Additional Notes
              </h2>
              <label htmlFor="notes" className="sr-only">Additional Notes</label>
              <textarea 
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Describe your dental concern..."
                rows="4"
                className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
              ></textarea>
            </section>

            {/* Submit Button */}
            <div className="pt-6 border-t border-gray-100">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary-dark text-white text-lg font-semibold py-4 rounded-xl shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <FiLoader className="animate-spin text-xl" /> Processing...
                  </>
                ) : (
                  'Book Appointment'
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Success Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 20 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-4 left-1/2 transform -translate-x-1/2 z-[100] bg-green-500 text-white px-6 py-3 rounded-full shadow-lg shadow-green-500/30 flex items-center gap-3 font-medium text-sm md:text-base"
          >
            <FiCheckCircle className="text-xl" /> Appointment saved successfully!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookAppointment;

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiClock, FiCheckCircle, FiXCircle, FiCalendar } from 'react-icons/fi';
import { subscribeToAppointments } from '../../../services/appointmentService';

const DashboardCard = ({ title, value, icon: Icon, colorClass, textClass, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between"
  >
    <div>
      <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
      <h3 className="text-3xl font-bold font-heading text-accent">{value}</h3>
    </div>
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${colorClass} ${textClass}`}>
      <Icon className="text-2xl" aria-hidden="true" />
    </div>
  </motion.div>
);

const AdminDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToAppointments((data) => {
      setAppointments(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const stats = {
    total: appointments.length,
    pending: appointments.filter(a => a.status === 'Pending').length,
    confirmed: appointments.filter(a => a.status === 'Confirmed').length,
    completed: appointments.filter(a => a.status === 'Completed').length,
    cancelled: appointments.filter(a => a.status === 'Cancelled').length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-heading text-accent">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1">Welcome back. Here is what's happening at the clinic today.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        <DashboardCard 
          title="Total Appointments" 
          value={stats.total} 
          icon={FiCalendar} 
          colorClass="bg-blue-50"
          textClass="text-blue-500"
          delay={0.1} 
        />
        <DashboardCard 
          title="Pending Requests" 
          value={stats.pending} 
          icon={FiClock} 
          colorClass="bg-yellow-50"
          textClass="text-yellow-500"
          delay={0.2} 
        />
        <DashboardCard 
          title="Confirmed" 
          value={stats.confirmed} 
          icon={FiUsers} 
          colorClass="bg-indigo-50"
          textClass="text-indigo-500"
          delay={0.3} 
        />
        <DashboardCard 
          title="Completed" 
          value={stats.completed} 
          icon={FiCheckCircle} 
          colorClass="bg-green-50"
          textClass="text-green-500"
          delay={0.4} 
        />
        <DashboardCard 
          title="Cancelled" 
          value={stats.cancelled} 
          icon={FiXCircle} 
          colorClass="bg-red-50"
          textClass="text-red-500"
          delay={0.5} 
        />
      </div>

      {/* Quick Recent Activity */}
      <div className="mt-10">
        <h2 className="text-xl font-bold font-heading text-accent mb-6">Recent Activity</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {appointments.slice(0, 5).length > 0 ? (
            <div className="divide-y divide-gray-100">
              {appointments.slice(0, 5).map((apt) => (
                <div key={apt.id} className="p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                      {apt.patientName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-accent">{apt.patientName}</p>
                      <p className="text-sm text-gray-500">{apt.treatment}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-accent">{new Date(apt.appointmentDate).toLocaleDateString()}</p>
                    <p className="text-xs text-gray-500">{apt.appointmentTime}</p>
                  </div>
                  <div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      apt.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                      apt.status === 'Confirmed' ? 'bg-indigo-100 text-indigo-700' :
                      apt.status === 'Completed' ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-gray-500">
              No recent appointments found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

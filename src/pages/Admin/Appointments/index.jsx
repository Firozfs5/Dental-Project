import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiSearch, FiFilter, FiMoreVertical, FiTrash2, 
  FiEye, FiX, FiCheckCircle, FiClock, FiAlertCircle,
  FiCalendar, FiPhone, FiMail, FiUser, FiXCircle,
  FiChevronLeft, FiChevronRight
} from 'react-icons/fi';
import { subscribeToAppointments, updateAppointmentStatus, deleteAppointmentRecord } from '../../../services/appointmentService';

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [treatmentFilter, setTreatmentFilter] = useState('');
  
  // Modals / Panels
  const [selectedAppointment, setSelectedAppointment] = useState(null); // For View Details
  const [deleteId, setDeleteId] = useState(null); // For Delete Confirmation
  const [actionMenuId, setActionMenuId] = useState(null); // For dropdown

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const unsubscribe = subscribeToAppointments((data) => {
      setAppointments(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const uniqueTreatments = [...new Set(appointments.map(a => a.treatment))];

  const filteredAppointments = useMemo(() => {
    return appointments.filter(apt => {
      const matchesSearch = 
        apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.phone.includes(searchTerm);
      const matchesStatus = statusFilter ? apt.status === statusFilter : true;
      const matchesTreatment = treatmentFilter ? apt.treatment === treatmentFilter : true;
      return matchesSearch && matchesStatus && matchesTreatment;
    });
  }, [appointments, searchTerm, statusFilter, treatmentFilter]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, treatmentFilter]);

  const totalPages = Math.ceil(filteredAppointments.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredAppointments.slice(indexOfFirstItem, indexOfLastItem);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateAppointmentStatus(id, newStatus);
      setActionMenuId(null);
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteAppointmentRecord(deleteId);
      setDeleteId(null);
    } catch (error) {
      console.error("Failed to delete", error);
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      Pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      Confirmed: 'bg-indigo-100 text-indigo-700 border-indigo-200',
      Completed: 'bg-green-100 text-green-700 border-green-200',
      Cancelled: 'bg-red-100 text-red-700 border-red-200',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${styles[status] || 'bg-gray-100 text-gray-700'}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6 relative h-full flex flex-col">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-heading text-accent">Appointments</h1>
          <p className="text-gray-500 mt-1">Manage and track all patient bookings.</p>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative md:col-span-2">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
          <input 
            type="text" 
            placeholder="Search by patient name or phone..."
            aria-label="Search appointments"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
          />
        </div>
        <div>
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all appearance-none cursor-pointer"
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
        <div>
          <select 
            value={treatmentFilter} 
            onChange={(e) => setTreatmentFilter(e.target.value)}
            aria-label="Filter by treatment"
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all appearance-none cursor-pointer"
          >
            <option value="">All Treatments</option>
            {uniqueTreatments.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex-1">
        <div className="overflow-x-auto min-h-[400px]">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : filteredAppointments.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-500">
              <FiCalendar className="text-4xl mb-3 text-gray-300" />
              <p>No appointments found matching your filters.</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-100 text-gray-500 text-sm font-medium uppercase tracking-wider">
                  <th className="py-4 px-6">Patient</th>
                  <th className="py-4 px-6">Treatment</th>
                  <th className="py-4 px-6">Schedule</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6">Submitted</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {currentItems.map((apt) => (
                  <tr key={apt.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-6">
                      <p className="font-semibold text-accent">{apt.patientName}</p>
                      <p className="text-sm text-gray-500">{apt.phone}</p>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm font-medium text-gray-700">{apt.treatment}</span>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-sm font-medium text-accent">{new Date(apt.appointmentDate).toLocaleDateString()}</p>
                      <p className="text-xs text-gray-500">{apt.appointmentTime}</p>
                    </td>
                    <td className="py-4 px-6">
                      {getStatusBadge(apt.status)}
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-500">
                      {apt.createdAt ? new Date(apt.createdAt.toDate()).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="py-4 px-6 text-right relative">
                      <button 
                        onClick={() => setActionMenuId(actionMenuId === apt.id ? null : apt.id)}
                        className="p-2 text-gray-400 hover:text-accent rounded-lg hover:bg-gray-100 transition-colors"
                        aria-label="Open action menu"
                      >
                        <FiMoreVertical />
                      </button>

                      {/* Action Dropdown */}
                      <AnimatePresence>
                        {actionMenuId === apt.id && (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="absolute right-8 top-10 w-48 bg-white rounded-xl shadow-xl border border-gray-100 z-10 py-2"
                          >
                            <button 
                              onClick={() => { setSelectedAppointment(apt); setActionMenuId(null); }}
                              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary flex items-center gap-2"
                            >
                              <FiEye /> View Details
                            </button>
                            <div className="border-t border-gray-100 my-1"></div>
                            <div className="px-3 py-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">Change Status</div>
                            <button onClick={() => handleStatusChange(apt.id, 'Confirmed')} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 flex items-center gap-2">
                                <FiCheckCircle /> Mark Confirmed
                            </button>
                            <button onClick={() => handleStatusChange(apt.id, 'Completed')} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 flex items-center gap-2">
                                <FiCheckCircle /> Mark Completed
                            </button>
                            <button onClick={() => handleStatusChange(apt.id, 'Cancelled')} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 flex items-center gap-2">
                                <FiXCircle /> Mark Cancelled
                            </button>
                            <div className="border-t border-gray-100 my-1"></div>
                            <button 
                              onClick={() => { setDeleteId(apt.id); setActionMenuId(null); }}
                              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                            >
                              <FiTrash2 /> Delete Record
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        
        {/* Pagination Controls */}
        {!loading && filteredAppointments.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Showing <span className="font-medium text-accent">{indexOfFirstItem + 1}</span> to <span className="font-medium text-accent">{Math.min(indexOfLastItem, filteredAppointments.length)}</span> of <span className="font-medium text-accent">{filteredAppointments.length}</span> results
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="p-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Previous page"
              >
                <FiChevronLeft />
              </button>
              <button 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="p-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Next page"
              >
                <FiChevronRight />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* View Details Side Panel Overlay */}
      <AnimatePresence>
        {selectedAppointment && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAppointment(null)}
              className="fixed inset-0 bg-accent/20 backdrop-blur-sm z-[100]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full md:w-[450px] bg-white shadow-2xl z-[101] flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold font-heading text-accent">Appointment Details</h2>
                <button 
                  onClick={() => setSelectedAppointment(null)}
                  className="p-2 text-gray-400 hover:text-accent rounded-full hover:bg-gray-100 transition-colors"
                >
                  <FiX className="text-xl" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto flex-1 space-y-6">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-2xl font-bold text-accent">{selectedAppointment.patientName}</h3>
                        <p className="text-primary font-medium">{selectedAppointment.treatment}</p>
                    </div>
                    {getStatusBadge(selectedAppointment.status)}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-5 space-y-4 border border-gray-100">
                    <div className="flex gap-3 items-center">
                        <div className="bg-white p-2 rounded-lg text-gray-500 shadow-sm"><FiPhone /></div>
                        <div>
                            <p className="text-xs text-gray-500 font-medium uppercase">Phone</p>
                            <p className="font-semibold text-accent">{selectedAppointment.phone}</p>
                        </div>
                    </div>
                    <div className="flex gap-3 items-center">
                        <div className="bg-white p-2 rounded-lg text-gray-500 shadow-sm"><FiMail /></div>
                        <div>
                            <p className="text-xs text-gray-500 font-medium uppercase">Email</p>
                            <p className="font-semibold text-accent">{selectedAppointment.email || 'N/A'}</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex gap-3 items-center">
                            <div className="bg-white p-2 rounded-lg text-gray-500 shadow-sm"><FiUser /></div>
                            <div>
                                <p className="text-xs text-gray-500 font-medium uppercase">Age</p>
                                <p className="font-semibold text-accent">{selectedAppointment.age || 'N/A'}</p>
                            </div>
                        </div>
                        <div className="flex gap-3 items-center">
                            <div className="bg-white p-2 rounded-lg text-gray-500 shadow-sm"><FiUser /></div>
                            <div>
                                <p className="text-xs text-gray-500 font-medium uppercase">Gender</p>
                                <p className="font-semibold text-accent">{selectedAppointment.gender || 'N/A'}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-5 space-y-4 border border-gray-100">
                    <div className="flex gap-3 items-center">
                        <div className="bg-white p-2 rounded-lg text-primary shadow-sm"><FiCalendar /></div>
                        <div>
                            <p className="text-xs text-gray-500 font-medium uppercase">Date</p>
                            <p className="font-semibold text-accent">{new Date(selectedAppointment.appointmentDate).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>
                    </div>
                    <div className="flex gap-3 items-center">
                        <div className="bg-white p-2 rounded-lg text-primary shadow-sm"><FiClock /></div>
                        <div>
                            <p className="text-xs text-gray-500 font-medium uppercase">Time</p>
                            <p className="font-semibold text-accent">{selectedAppointment.appointmentTime}</p>
                        </div>
                    </div>
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-accent uppercase tracking-wider mb-2">Patient Notes</h4>
                    <div className="bg-gray-50 p-4 rounded-xl text-gray-600 text-sm border border-gray-100 min-h-[100px]">
                        {selectedAppointment.notes || 'No additional notes provided.'}
                    </div>
                </div>
                
                <div className="pt-4 border-t border-gray-100 text-xs text-gray-400">
                    ID: {selectedAppointment.id} <br/>
                    Submitted: {selectedAppointment.createdAt ? new Date(selectedAppointment.createdAt.toDate()).toLocaleString() : 'N/A'}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteId && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-accent/40 backdrop-blur-sm z-[200] flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="bg-white rounded-3xl p-6 md:p-8 max-w-sm w-full text-center shadow-2xl"
              >
                <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiAlertCircle className="text-3xl" />
                </div>
                <h3 className="text-xl font-bold text-accent mb-2">Delete Appointment?</h3>
                <p className="text-gray-500 mb-6 text-sm">
                  This action cannot be undone. Are you sure you want to permanently delete this record?
                </p>
                <div className="flex gap-3">
                  <button 
                    onClick={() => setDeleteId(null)}
                    className="flex-1 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-accent font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleDelete}
                    className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold shadow-md shadow-red-500/20 transition-all"
                  >
                    Delete
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminAppointments;

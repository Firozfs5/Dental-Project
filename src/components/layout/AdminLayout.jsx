import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiHome, FiCalendar, FiMessageSquare, FiGrid, 
  FiLayout, FiSettings, FiLogOut, FiMenu, FiX, FiBell
} from 'react-icons/fi';
import { FaTooth } from 'react-icons/fa';
import { logoutAdmin } from '../../firebase/auth';
import { useAuth } from '../../context/AuthContext';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const handleLogout = async () => {
    try {
      await logoutAdmin();
      navigate('/admin/login');
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const menuItems = [
    { name: 'Dashboard', icon: FiHome, path: '/admin/dashboard' },
    { name: 'Appointments', icon: FiCalendar, path: '/admin/appointments' },
    { name: 'Reviews', icon: FiMessageSquare, path: '/admin/reviews', isComingSoon: true },
    { name: 'Treatments', icon: FiGrid, path: '/admin/treatments', isComingSoon: true },
    { name: 'Website Content', icon: FiLayout, path: '/admin/cms', isComingSoon: true },
    { name: 'Settings', icon: FiSettings, path: '/admin/settings', isComingSoon: true },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="p-6 flex items-center gap-4 border-b border-gray-100 flex-shrink-0">
        <div className="bg-primary/10 p-2.5 rounded-xl text-primary flex-shrink-0">
          <FaTooth className="text-xl" />
        </div>
        <motion.span 
          animate={{ opacity: isSidebarOpen || isMobileSidebarOpen ? 1 : 0 }}
          className="text-xl font-bold font-heading text-accent whitespace-nowrap"
        >
          Clinic Admin
        </motion.span>
      </div>

      <div className="px-4 py-6 flex-grow overflow-y-auto overflow-x-hidden no-scrollbar">
        <ul className="space-y-3">
          {menuItems.map((item) => (
            <li key={item.name}>
              {item.isComingSoon ? (
                <div
                  className={`flex items-center gap-4 px-4 py-3.5 rounded-xl text-gray-400 cursor-not-allowed group relative transition-all ${!isSidebarOpen && !isMobileSidebarOpen ? 'justify-center px-0' : ''}`}
                  title="Coming Soon"
                >
                  <item.icon className="text-xl flex-shrink-0" />
                  <motion.span 
                    animate={{ opacity: isSidebarOpen || isMobileSidebarOpen ? 1 : 0 }}
                    className="font-medium whitespace-nowrap"
                  >
                    {item.name}
                  </motion.span>
                  <motion.span 
                    animate={{ opacity: isSidebarOpen || isMobileSidebarOpen ? 1 : 0 }}
                    className="text-[10px] uppercase font-bold bg-gray-100 text-gray-400 px-2 py-0.5 rounded-full ml-auto whitespace-nowrap"
                  >
                    Soon
                  </motion.span>
                </div>
              ) : (
                <NavLink
                  to={item.path}
                  onClick={() => setIsMobileSidebarOpen(false)}
                  className={({ isActive }) => 
                    `flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all ${!isSidebarOpen && !isMobileSidebarOpen ? 'justify-center px-0' : ''} ${
                      isActive 
                        ? 'bg-primary text-white shadow-md shadow-primary/20' 
                        : 'text-gray-500 hover:bg-primary/5 hover:text-primary'
                    }`
                  }
                  title={item.name}
                >
                  <item.icon className="text-xl flex-shrink-0" />
                  <motion.span 
                    animate={{ opacity: isSidebarOpen || isMobileSidebarOpen ? 1 : 0 }}
                    className="font-medium whitespace-nowrap"
                  >
                    {item.name}
                  </motion.span>
                </NavLink>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="p-4 border-t border-gray-100 flex-shrink-0">
        <button
          onClick={handleLogout}
          className={`flex items-center gap-4 w-full px-4 py-3.5 rounded-xl text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors ${!isSidebarOpen && !isMobileSidebarOpen ? 'justify-center px-0' : ''}`}
          title="Logout"
        >
          <FiLogOut className="text-xl flex-shrink-0" />
          <motion.span 
            animate={{ opacity: isSidebarOpen || isMobileSidebarOpen ? 1 : 0 }}
            className="font-medium whitespace-nowrap"
          >
            Logout
          </motion.span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      
      {/* Desktop Sidebar */}
      <motion.aside 
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="hidden md:flex flex-col bg-white border-r border-gray-200 z-20 sticky top-0 h-screen transition-all duration-300"
      >
        <SidebarContent />
      </motion.aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileSidebarOpen(false)}
              className="fixed inset-0 bg-accent/20 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200 z-50 flex flex-col md:hidden"
            >
              <div className="absolute top-4 right-4 md:hidden">
                <button onClick={() => setIsMobileSidebarOpen(false)} className="text-gray-500 hover:text-accent p-2">
                  <FiX className="text-xl" />
                </button>
              </div>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        
        {/* Top Navbar */}
        <header className="bg-white border-b border-gray-200 h-16 flex-shrink-0 flex items-center justify-between px-4 md:px-6 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => {
                setIsSidebarOpen(!isSidebarOpen);
                setIsMobileSidebarOpen(true); // For mobile
              }}
              className="text-gray-500 hover:text-primary transition-colors p-2 -ml-2 rounded-lg hover:bg-gray-100"
            >
              <FiMenu className="text-xl" />
            </button>
            <h2 className="font-heading font-semibold text-lg text-accent hidden sm:block">Shri Balaji Dental Clinic</h2>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <button className="relative text-gray-500 hover:text-primary transition-colors">
              <FiBell className="text-xl" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold font-heading text-sm uppercase">
                {currentUser?.email ? currentUser.email.charAt(0) : 'A'}
              </div>
              <div className="hidden md:block text-sm">
                <p className="font-semibold text-accent leading-none">Admin</p>
                <p className="text-gray-500 text-xs mt-1 truncate max-w-[120px]">{currentUser?.email}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

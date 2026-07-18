import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Showcase from './components/Showcase';
import AboutDoctor from './components/AboutDoctor';
import Treatments from './components/Treatments';
import Reviews from './components/Reviews';
import Location from './components/Location';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BeforeAfterGallery from './components/BeforeAfterGallery';

// Auth Context
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Lazy Load Pages
const BookAppointment = lazy(() => import('./pages/BookAppointment'));
const AppointmentSuccess = lazy(() => import('./pages/AppointmentSuccess'));
const AdminLayout = lazy(() => import('./components/layout/AdminLayout'));
const AdminLogin = lazy(() => import('./pages/Admin/Login'));
const AdminDashboard = lazy(() => import('./pages/Admin/Dashboard'));
const AdminAppointments = lazy(() => import('./pages/Admin/Appointments'));

const Home = () => (
  <main className="flex-grow">
    <Hero />
    <Showcase />
    <AboutDoctor />
    <Treatments />
    <BeforeAfterGallery />
    <Reviews />
    <Location />
    <Contact />
  </main>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center bg-secondary">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        }>
          <Routes>
            {/* Public Routes with Navbar/Footer */}
            <Route path="/*" element={
              <div className="min-h-screen flex flex-col font-sans text-accent bg-secondary">
                <Navbar />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/book-appointment" element={<BookAppointment />} />
                  <Route path="/appointment-success" element={<AppointmentSuccess />} />
                </Routes>
                <Footer />
              </div>
            } />

            {/* Admin Auth */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* Protected Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="appointments" element={<AdminAppointments />} />
            </Route>
          </Routes>
        </Suspense>
      </Router>
    </AuthProvider>
  );
}

export default App;

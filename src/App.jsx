import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Admissions from './pages/Admissions';
import Results from './pages/Results';
import Contact from './pages/Contact';
import Colleges from './pages/Colleges';
import Events from './pages/Events';
import Blogs from './pages/Blogs';

// Admin imports
import AdminLogin from './admin/pages/AdminLogin';
import AdminDashboard from './admin/pages/AdminDashboard';
import ManageNews from './admin/pages/ManageNews';
import ManageResults from './admin/pages/ManageResults';
import ManageGallery from './admin/pages/ManageGallery';
import ManageContent from './admin/pages/ManageContent';
import ProtectedRoute from './admin/components/ProtectedRoute';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={
        <div className="flex flex-col min-h-screen bg-[#f5fbf8] font-sans text-slate-900">
          <Navbar />
          <main className="flex-grow">
            <Home />
          </main>
          <Footer />
        </div>
      } />
      <Route path="/about" element={
        <div className="flex flex-col min-h-screen bg-[#f5fbf8] font-sans text-slate-900">
          <Navbar />
          <main className="flex-grow">
            <About />
          </main>
          <Footer />
        </div>
      } />
      <Route path="/admissions" element={
        <div className="flex flex-col min-h-screen bg-[#f5fbf8] font-sans text-slate-900">
          <Navbar />
          <main className="flex-grow">
            <Admissions />
          </main>
          <Footer />
        </div>
      } />
      <Route path="/colleges" element={
        <div className="flex flex-col min-h-screen bg-[#f5fbf8] font-sans text-slate-900">
          <Navbar />
          <main className="flex-grow">
            <Colleges />
          </main>
          <Footer />
        </div>
      } />
      <Route path="/results" element={
        <div className="flex flex-col min-h-screen bg-[#f5fbf8] font-sans text-slate-900">
          <Navbar />
          <main className="flex-grow">
            <Results />
          </main>
          <Footer />
        </div>
      } />
      <Route path="/contact" element={
        <div className="flex flex-col min-h-screen bg-[#f5fbf8] font-sans text-slate-900">
          <Navbar />
          <main className="flex-grow">
            <Contact />
          </main>
          <Footer />
        </div>
      } />
      <Route path="/events" element={
        <div className="flex flex-col min-h-screen bg-[#f5fbf8] font-sans text-slate-900">
          <Navbar />
          <main className="flex-grow">
            <Events />
          </main>
          <Footer />
        </div>
      } />
      <Route path="/blogs" element={
        <div className="flex flex-col min-h-screen bg-[#f5fbf8] font-sans text-slate-900">
          <Navbar />
          <main className="flex-grow">
            <Blogs />
          </main>
          <Footer />
        </div>
      } />

      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={
        <ProtectedRoute>
          <AdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/admin/news" element={
        <ProtectedRoute>
          <ManageNews />
        </ProtectedRoute>
      } />
      <Route path="/admin/results" element={
        <ProtectedRoute>
          <ManageResults />
        </ProtectedRoute>
      } />
      <Route path="/admin/gallery" element={
        <ProtectedRoute>
          <ManageGallery />
        </ProtectedRoute>
      } />
      <Route path="/admin/content" element={
        <ProtectedRoute>
          <ManageContent />
        </ProtectedRoute>
      } />
    </Routes>
  );
}

export default App;

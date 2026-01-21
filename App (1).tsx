
import React from 'react';
import { HashRouter, Routes, Route, Outlet } from 'react-router-dom';
import { SiteDataProvider } from './context/SiteDataContext';
import { AuthProvider } from './context/AuthContext';

import PublicLayout from './components/public/PublicLayout';
import HomePage from './pages/public/HomePage';
import ServicesPage from './pages/public/ServicesPage';
import ContactPage from './pages/public/ContactPage';
import AboutPage from './pages/public/AboutPage';
import LegalServicesPage from './pages/public/LegalServicesPage';

import AdminLayout from './components/admin/AdminLayout';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminServiceManagement from './pages/admin/AdminServiceManagement';
import AdminContentManagement from './pages/admin/AdminContentManagement';
import AdminRequests from './pages/admin/AdminRequests';
import ProtectedRoute from './components/admin/ProtectedRoute';

function App() {
  return (
    <SiteDataProvider>
      <AuthProvider>
        <HashRouter>
          <Routes>
            {/* Public Website */}
            <Route path="/" element={<PublicLayout />}>
              <Route index element={<HomePage />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="legal-services" element={<LegalServicesPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="about" element={<AboutPage />} />
            </Route>
            
            {/* Admin Panel */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="services" element={<AdminServiceManagement />} />
              <Route path="content" element={<AdminContentManagement />} />
              <Route path="requests" element={<AdminRequests />} />
            </Route>
          </Routes>
        </HashRouter>
      </AuthProvider>
    </SiteDataProvider>
  );
}

export default App;
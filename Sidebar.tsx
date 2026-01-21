
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { DashboardIcon, ServicesIcon, ContentIcon, RequestsIcon, LogoutIcon, LegalIcon } from '../common/Icons';

const Sidebar: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center px-4 py-2 mt-2 text-gray-100 transition-colors duration-200 transform rounded-md hover:bg-gray-700 ${
      isActive ? 'bg-gray-700' : ''
    }`;

  return (
    <div className="flex flex-col w-64 bg-gray-800">
      <div className="flex items-center justify-center mt-8">
        <div className="flex items-center">
          <LegalIcon className="w-8 h-8 text-yellow-400" />
          <span className="text-white text-2xl mx-2 font-semibold">Admin</span>
        </div>
      </div>
      <nav className="flex-1 mt-10 px-2">
        <NavLink to="/admin" end className={navLinkClass}>
          <DashboardIcon className="w-5 h-5" />
          <span className="mx-4 font-medium">Dashboard</span>
        </NavLink>
        <NavLink to="/admin/services" className={navLinkClass}>
          <ServicesIcon className="w-5 h-5" />
          <span className="mx-4 font-medium">Services</span>
        </NavLink>
        <NavLink to="/admin/content" className={navLinkClass}>
          <ContentIcon className="w-5 h-5" />
          <span className="mx-4 font-medium">Content</span>
        </NavLink>
        <NavLink to="/admin/requests" className={navLinkClass}>
          <RequestsIcon className="w-5 h-5" />
          <span className="mx-4 font-medium">Requests</span>
        </NavLink>
        
        <div className="absolute bottom-0 w-full left-0 px-2 pb-4">
             <button onClick={handleLogout} className="flex items-center w-full px-4 py-2 mt-2 text-gray-100 transition-colors duration-200 transform rounded-md hover:bg-gray-700">
                <LogoutIcon className="w-5 h-5" />
                <span className="mx-4 font-medium">Logout</span>
            </button>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
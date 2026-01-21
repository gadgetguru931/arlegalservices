
import React from 'react';
import { useSiteData } from '../../context/SiteDataContext';
import { Link } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const { siteData, customerRequests } = useSiteData();

  return (
    <div>
      <h3 className="text-3xl font-medium text-gray-700">Dashboard</h3>
      <div className="mt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex items-center px-5 py-6 bg-white rounded-md shadow-sm">
            <div className="p-3 bg-blue-600 bg-opacity-75 rounded-full">
              <svg className="w-8 h-8 text-white" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.99999 11.2V21H11.2V14H16.8V21H21V11.2L14 4.2L6.99999 11.2Z" fill="currentColor"></path></svg>
            </div>
            <div className="mx-5">
              <h4 className="text-2xl font-semibold text-gray-700">{siteData.services.length}</h4>
              <div className="text-gray-500">Total Services</div>
            </div>
          </div>
          <div className="flex items-center px-5 py-6 bg-white rounded-md shadow-sm">
            <div className="p-3 bg-green-600 bg-opacity-75 rounded-full">
               <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            </div>
            <div className="mx-5">
              <h4 className="text-2xl font-semibold text-gray-700">{customerRequests.length}</h4>
              <div className="text-gray-500">Customer Requests</div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-8">
        <h4 className="text-lg font-medium text-gray-700">Quick Actions</h4>
        <div className="mt-4 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <Link to="/admin/services" className="px-4 py-2 font-medium tracking-wide text-white capitalize transition-colors duration-200 transform bg-blue-600 rounded-md hover:bg-blue-500 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-80">
                Manage Services
            </Link>
            <Link to="/admin/content" className="px-4 py-2 font-medium tracking-wide text-white capitalize transition-colors duration-200 transform bg-green-600 rounded-md hover:bg-green-500 focus:outline-none focus:ring focus:ring-green-300 focus:ring-opacity-80">
                Edit Website Content
            </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
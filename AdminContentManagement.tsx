
import React, { useState } from 'react';
import { useSiteData } from '../../context/SiteDataContext';

const AdminContentManagement: React.FC = () => {
  const { siteData, setSiteData } = useSiteData();
  const [homeContent, setHomeContent] = useState(siteData.homePageContent);
  const [aboutContent, setAboutContent] = useState(siteData.aboutPageContent);
  const [contactInfo, setContactInfo] = useState(siteData.contactInfo);
  const [status, setStatus] = useState('');

  const handleHomeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setHomeContent(prev => ({ ...prev, [name]: value }));
  };

  const handleAboutChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === "points") {
        setAboutContent(prev => ({ ...prev, points: value.split('\n') }));
    } else {
        setAboutContent(prev => ({ ...prev, [name]: value }));
    }
  };
  
  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setContactInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setSiteData(prev => ({
      ...prev,
      homePageContent: homeContent,
      aboutPageContent: aboutContent,
      contactInfo: contactInfo,
    }));
    setStatus('Content updated successfully!');
    setTimeout(() => setStatus(''), 3000);
  };

  return (
    <div>
      <h3 className="text-3xl font-medium text-gray-700">Website Content Management</h3>
      
      {status && <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">{status}</div>}

      <div className="mt-8 bg-white p-6 rounded-md shadow-md">
        <h4 className="text-xl font-semibold mb-4">Home Page Content</h4>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Heading</label>
            <input type="text" name="heading" value={homeContent.heading} onChange={handleHomeChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Sub Heading</label>
            <input type="text" name="subHeading" value={homeContent.subHeading} onChange={handleHomeChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Intro Text (Urdu)</label>
            <textarea name="introText" value={homeContent.introText} onChange={handleHomeChange} rows={3} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 font-urdu" dir="rtl" />
          </div>
        </div>
      </div>
      
      <div className="mt-8 bg-white p-6 rounded-md shadow-md">
        <h4 className="text-xl font-semibold mb-4">About Us Page Content</h4>
        <div className="space-y-4">
           <div>
            <label className="block text-sm font-medium text-gray-700">Points (one per line)</label>
            <textarea name="points" value={aboutContent.points.join('\n')} onChange={handleAboutChange} rows={3} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Philosophy (Urdu)</label>
            <textarea name="philosophy" value={aboutContent.philosophy} onChange={handleAboutChange} rows={3} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 font-urdu" dir="rtl" />
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white p-6 rounded-md shadow-md">
        <h4 className="text-xl font-semibold mb-4">Contact Information</h4>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">WhatsApp Number</label>
            <input type="text" name="whatsapp" value={contactInfo.whatsapp} onChange={handleContactChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
            <input type="text" name="phone" value={contactInfo.phone} onChange={handleContactChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
          </div>
           <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input type="email" name="email" value={contactInfo.email} onChange={handleContactChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
          </div>
        </div>
      </div>
      
      <div className="mt-8">
        <button onClick={handleSave} className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save All Changes</button>
      </div>
    </div>
  );
};

export default AdminContentManagement;
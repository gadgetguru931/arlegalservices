
import React, { useState } from 'react';
import { useSiteData } from '../../context/SiteDataContext';
import type { Service } from '../../types';
import { TranslateIcon, LegalIcon, PhotoIcon, DataEntryIcon, FormIcon, OfficeIcon } from '../../components/common/Icons';

const iconMap: { [key: string]: React.FC<React.SVGProps<SVGSVGElement>> } = {
  TranslateIcon, LegalIcon, PhotoIcon, DataEntryIcon, FormIcon, OfficeIcon
};

const AdminServiceManagement: React.FC = () => {
  const { siteData, setSiteData } = useSiteData();
  const [editingService, setEditingService] = useState<Service | null>(null);

  const handleEdit = (service: Service) => {
    setEditingService({ ...service });
  };

  const handleSave = () => {
    if (!editingService) return;
    setSiteData(prev => ({
      ...prev,
      services: prev.services.map(s => s.id === editingService.id ? editingService : s),
    }));
    setEditingService(null);
  };
  
  const handleCancel = () => {
    setEditingService(null);
  }

  return (
    <div>
      <h3 className="text-3xl font-medium text-gray-700">Service Management</h3>
      
      <div className="mt-8">
        <div className="bg-white p-6 rounded-md shadow-md">
          <h4 className="text-xl font-semibold mb-4">Current Services</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteData.services.map(service => (
              <div 
                key={service.id} 
                className="border p-4 rounded-lg cursor-pointer hover:shadow-xl hover:border-blue-400 transition-all duration-200"
                onClick={() => handleEdit(service)}
              >
                <div className="flex items-center mb-2">
                   <service.icon className="w-8 h-8 text-blue-800 mr-3" />
                   <h5 className="text-lg font-bold">{service.title}</h5>
                </div>
                <ul className="list-disc list-inside text-gray-600 mb-4">
                    {service.description.map((desc, i) => <li key={i}>{desc}</li>)}
                </ul>
                <p className="text-sm text-gray-500">Button Text: "{service.buttonText}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {editingService && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-2xl">
            <h4 className="text-2xl font-bold mb-6">Edit Service: {editingService.title}</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input 
                  type="text" 
                  value={editingService.title}
                  onChange={e => setEditingService({...editingService, title: e.target.value})}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
               <div>
                <label className="block text-sm font-medium text-gray-700">Description (one item per line)</label>
                <textarea 
                  rows={4}
                  value={editingService.description.join('\n')}
                  onChange={e => setEditingService({...editingService, description: e.target.value.split('\n')})}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Button Text</label>
                <input 
                  type="text" 
                  value={editingService.buttonText}
                  onChange={e => setEditingService({...editingService, buttonText: e.target.value})}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end space-x-4">
              <button onClick={handleCancel} className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400">Cancel</button>
              <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminServiceManagement;
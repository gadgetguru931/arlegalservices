
import React from 'react';
import { useSiteData } from '../../context/SiteDataContext';

const AdminRequests: React.FC = () => {
  const { customerRequests } = useSiteData();

  const exportData = (format: 'csv' | 'json') => {
    const dataStr = JSON.stringify(customerRequests, null, 2);
    let dataUri = '';
    if (format === 'json') {
      dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    } else {
        const header = Object.keys(customerRequests[0]).join(',');
        const rows = customerRequests.map(row => Object.values(row).map(val => `"${val instanceof Date ? val.toISOString() : val}"`).join(','));
        const csvContent = [header, ...rows].join('\n');
        dataUri = 'data:text/csv;charset=utf-8,'+ encodeURIComponent(csvContent);
    }
    
    const exportFileDefaultName = `customer_requests.${format}`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  }

  return (
    <div>
      <div className="flex justify-between items-center">
        <h3 className="text-3xl font-medium text-gray-700">Customer Requests</h3>
        <div className="space-x-2">
            <button onClick={() => exportData('csv')} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm">Export as CSV</button>
            <button onClick={() => exportData('json')} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm">Export as JSON</button>
        </div>
      </div>
      
      <div className="mt-8">
        <div className="bg-white p-6 rounded-md shadow-md">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Message</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {customerRequests.map(request => (
                  <tr key={request.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{request.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{request.phone}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{request.service}</td>
                    <td className="px-6 py-4 text-sm text-gray-500 max-w-sm whitespace-normal">{request.message}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{request.timestamp.toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {customerRequests.length === 0 && <p className="text-center text-gray-500 py-4">No requests found.</p>}
        </div>
      </div>
    </div>
  );
};

export default AdminRequests;
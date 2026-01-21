
import React, { createContext, useState, useContext, ReactNode } from 'react';
import type { SiteData, CustomerRequest } from '../types';
import { INITIAL_SITE_DATA, MOCK_CUSTOMER_REQUESTS } from '../constants';

interface SiteDataContextType {
  siteData: SiteData;
  setSiteData: React.Dispatch<React.SetStateAction<SiteData>>;
  customerRequests: CustomerRequest[];
  addCustomerRequest: (request: Omit<CustomerRequest, 'id' | 'timestamp'>) => void;
}

const SiteDataContext = createContext<SiteDataContextType | undefined>(undefined);

export const SiteDataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [siteData, setSiteData] = useState<SiteData>(INITIAL_SITE_DATA);
  const [customerRequests, setCustomerRequests] = useState<CustomerRequest[]>(MOCK_CUSTOMER_REQUESTS);

  const addCustomerRequest = (request: Omit<CustomerRequest, 'id' | 'timestamp'>) => {
    const newRequest: CustomerRequest = {
      ...request,
      id: (customerRequests.length + 1).toString(),
      timestamp: new Date(),
    };
    setCustomerRequests(prev => [newRequest, ...prev]);
  };

  return (
    <SiteDataContext.Provider value={{ siteData, setSiteData, customerRequests, addCustomerRequest }}>
      {children}
    </SiteDataContext.Provider>
  );
};

export const useSiteData = (): SiteDataContextType => {
  const context = useContext(SiteDataContext);
  if (!context) {
    throw new Error('useSiteData must be used within a SiteDataProvider');
  }
  return context;
};
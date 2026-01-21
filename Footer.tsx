
import React from 'react';
import { useSiteData } from '../../context/SiteDataContext';
import { ARLogoIcon } from '../common/Icons';

const Footer: React.FC = () => {
    const { siteData } = useSiteData();
    const { contactInfo } = siteData;
  return (
    <footer className="bg-brand-charcoal text-brand-text-slate">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
             <div className="flex items-center">
                <ARLogoIcon className="h-10 w-10" />
                <span className="font-bold text-xl ml-3 text-brand-text-light tracking-wider">AR Legal Services</span>
              </div>
            <p className="text-base">
              Your trusted partner for professional legal and digital support, committed to integrity and punctuality.
            </p>
          </div>
          <div className="md:mx-auto">
            <h3 className="text-lg font-semibold text-brand-text-light">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#/" className="text-base hover:text-brand-cyan transition-colors">Home</a></li>
              <li><a href="#/services" className="text-base hover:text-brand-cyan transition-colors">Services</a></li>
              <li><a href="#/legal-services" className="text-base hover:text-brand-cyan transition-colors">Legal Services</a></li>
              <li><a href="#/about" className="text-base hover:text-brand-cyan transition-colors">About Us</a></li>
              <li><a href="#/contact" className="text-base hover:text-brand-cyan transition-colors">Contact Us</a></li>
            </ul>
          </div>
          <div className="md:mx-auto">
            <h3 className="text-lg font-semibold text-brand-text-light">Contact Info</h3>
            <ul className="mt-4 space-y-2">
              <li>Phone: <a href={`tel:${contactInfo.phone}`} className="hover:text-brand-cyan transition-colors">{contactInfo.phone}</a></li>
              <li>WhatsApp: <a href={`https://wa.me/${contactInfo.whatsapp}`} className="hover:text-brand-cyan transition-colors">{contactInfo.whatsapp}</a></li>
              <li>Email: <a href={`mailto:${contactInfo.email}`} className="hover:text-brand-cyan transition-colors">{contactInfo.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-brand-text-slate/20 pt-8 text-center text-base">
          <p>&copy; {new Date().getFullYear()} AR Legal Services. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import React, { useState, useEffect } from 'react';
import { useSiteData } from '../../context/SiteDataContext';
import { useLocation } from 'react-router-dom';
import type { Service } from '../../types';

const ContactPage: React.FC = () => {
  const { siteData, addCustomerRequest } = useSiteData();
  const { contactInfo, services } = siteData;
  const location = useLocation();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');
  
  const inputStyles = "py-3 px-4 block w-full bg-brand-navy border-brand-text-slate/30 rounded-md text-brand-text-light focus:ring-brand-cyan focus:border-brand-cyan";

  useEffect(() => {
    if (location.state?.selectedService) {
      setSelectedService(location.state.selectedService);
    }
  }, [location.state]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && phone && selectedService && message) {
      addCustomerRequest({ name, phone, service: selectedService, message });
      setFormStatus('success');
      setName('');
      setPhone('');
      setSelectedService('');
      setMessage('');
      setTimeout(() => setFormStatus('idle'), 5000);
    } else {
      setFormStatus('error');
    }
  };

  return (
    <div className="bg-transparent py-20 px-4 sm:px-6 lg:px-8 lg:py-28">
      <div className="relative max-w-xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-brand-text-light sm:text-4xl">Get In Touch</h2>
          <p className="mt-4 text-lg leading-6 text-brand-text-slate">
            Have a question or need to request a service? Fill out the form below and we'll get back to you promptly.
          </p>
        </div>
        <div className="mt-12">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-8">
            <div className="sm:col-span-2">
              <label htmlFor="name" className="block text-sm font-medium text-brand-text-light">Full Name</label>
              <div className="mt-1">
                <input type="text" name="name" id="name" value={name} onChange={(e) => setName(e.target.value)} required className={inputStyles} />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="phone" className="block text-sm font-medium text-brand-text-light">Phone / WhatsApp Number</label>
              <div className="mt-1">
                <input type="text" name="phone" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} required className={inputStyles} />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="service" className="block text-sm font-medium text-brand-text-light">Service of Interest</label>
              <div className="mt-1">
                <select id="service" name="service" value={selectedService} onChange={(e) => setSelectedService(e.target.value)} required className={inputStyles}>
                  <option value="" disabled>-- Please select a service --</option>
                  {services.map((category: Service) => (
                    <optgroup key={category.id} label={category.title} className="bg-brand-charcoal font-bold text-brand-text-light">
                      {category.description.map((item, index) => (
                        <option key={`${category.id}-${index}`} value={item} className="bg-brand-navy text-brand-text-slate font-normal">
                          {item}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                  <option value="Other" className="bg-brand-navy">Other Inquiry</option>
                </select>
              </div>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="block text-sm font-medium text-brand-text-light">Message</label>
              <div className="mt-1">
                <textarea id="message" name="message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} required className={inputStyles}></textarea>
              </div>
            </div>
            <div className="sm:col-span-2">
              <button type="submit" className="w-full inline-flex items-center justify-center px-6 py-3 border border-brand-cyan bg-brand-cyan rounded-md shadow-lg text-base font-semibold text-white hover:bg-brand-cyan/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-charcoal focus:ring-brand-cyan">
                Send Message
              </button>
            </div>
             {formStatus === 'success' && <p className="text-green-400 sm:col-span-2 text-center">Thank you! Your message has been sent successfully.</p>}
             {formStatus === 'error' && <p className="text-red-400 sm:col-span-2 text-center">Please fill out all required fields to proceed.</p>}
          </form>
          
          <div className="mt-16 text-center">
            <h3 className="text-xl font-semibold text-brand-text-light">Direct Contact</h3>
            <p className="mt-2 text-brand-text-slate">For immediate assistance, please use the options below.</p>
            <div className="mt-6 flex justify-center gap-4">
              <a href={`https://wa.me/${contactInfo.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700">
                WhatsApp Us
              </a>
              <a href={`tel:${contactInfo.phone}`} className="inline-flex items-center px-6 py-3 border border-brand-cyan text-base font-medium rounded-md text-brand-cyan bg-transparent hover:bg-brand-cyan/10 transition-colors">
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
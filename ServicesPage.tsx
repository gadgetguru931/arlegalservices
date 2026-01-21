
import React from 'react';
import { useSiteData } from '../../context/SiteDataContext';
import { Link } from 'react-router-dom';

const ServicesPage: React.FC = () => {
  const { siteData } = useSiteData();
  const { services } = siteData;

  return (
    <div className="bg-transparent">
      <div className="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:py-28 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-brand-cyan tracking-widest uppercase">Our Services</h2>
          <p className="mt-2 text-4xl font-extrabold text-brand-text-light sm:text-5xl tracking-tight">
            Your Partner for Digital & Legal Solutions
          </p>
          <p className="max-w-2xl mt-6 mx-auto text-xl text-brand-text-slate">
            We deliver a comprehensive suite of services to meet your personal and professional needs with precision and care.
          </p>
        </div>

        <div className="mt-20 space-y-16">
          {services.map((category) => (
            <div key={category.id}>
              <div className="flex items-center gap-4 border-b-2 border-brand-navy pb-4 mb-8">
                 <div className="p-3 bg-brand-charcoal rounded-md text-brand-gold border border-brand-text-slate/20">
                    <category.icon className="h-8 w-8" />
                 </div>
                <h3 className="text-3xl font-bold text-brand-text-light">{category.title}</h3>
              </div>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {category.description.map((item, index) => (
                  <div key={index} className="group bg-brand-navy/50 hover:bg-brand-navy backdrop-blur-sm border border-brand-text-slate/20 hover:border-brand-cyan/50 rounded-lg p-6 transition-all duration-300 transform hover:-translate-y-1">
                    <div className="flex flex-col justify-between h-full">
                       <div>
                         <h4 className="text-lg font-semibold text-brand-text-light">{item}</h4>
                       </div>
                       <div className="mt-6">
                         <Link
                           to='/contact'
                           state={{ selectedService: item }}
                           className="w-full text-center inline-block px-4 py-2 border border-brand-cyan text-sm font-medium rounded-md text-brand-cyan bg-transparent hover:bg-brand-cyan/10 transition-colors"
                         >
                           Request This Service
                         </Link>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
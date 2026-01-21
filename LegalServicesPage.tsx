
import React from 'react';
import { useSiteData } from '../../context/SiteDataContext';
import { useNavigate } from 'react-router-dom';
import { LegalIcon } from '../../components/common/Icons';

const LegalServicesPage: React.FC = () => {
  const { siteData } = useSiteData();
  const navigate = useNavigate();
  const legalService = siteData.services.find(s => s.id === 'legal');
  const mainCtaClass = "mt-10 w-full inline-flex items-center justify-center px-6 py-3 border border-brand-cyan bg-brand-cyan text-base font-semibold rounded-md text-white hover:bg-brand-cyan/90 transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-brand-cyan/40 sm:w-auto";

  if (!legalService) {
    return (
      <div className="text-center py-20 text-brand-text-light">
        Legal service details not found.
      </div>
    );
  }

  return (
    <div className="bg-transparent text-brand-text-slate">
      {/* Hero Section */}
      <section className="relative py-28 px-4 sm:px-6 lg:px-8">
        <div className="relative max-w-3xl mx-auto text-center">
          <LegalIcon className="h-16 w-16 mx-auto text-brand-cyan" />
          <h1 className="mt-6 text-4xl md:text-5xl font-extrabold tracking-tight text-brand-text-light">
            Expert Legal & Document Drafting Services
          </h1>
          <p className="mt-6 text-lg md:text-xl text-brand-text-slate max-w-2xl mx-auto">
            From official paperwork to custom agreements, we provide reliable and professional support for all your legal documentation needs, ensuring accuracy and confidentiality.
          </p>
        </div>
      </section>

      {/* Services Details Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-brand-text-light">Our Legal & Document Expertise</h2>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
            {legalService.description.map((item, index) => (
              <div key={index} className="flex items-start p-6 bg-brand-navy/50 border border-brand-text-slate/20 rounded-lg">
                <svg className="h-7 w-7 text-brand-gold flex-shrink-0 mr-4 mt-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm14 0H4v10h12V5zM6 7a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 4a1 1 0 100 2h4a1 1 0 100-2H7z" clipRule="evenodd" />
                </svg>
                <div>
                  <h3 className="text-lg font-semibold text-brand-text-light">{item}</h3>
                  <p className="mt-1 text-brand-text-slate">Expert handling of all related documentation and processes.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

       {/* Call to Action Section */}
      <section className="bg-brand-navy/50">
        <div className="max-w-4xl mx-auto text-center py-20 px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-brand-text-light sm:text-4xl">
            <span className="block">Need Professional Legal Help?</span>
            <span className="block text-brand-cyan mt-2">Let's discuss your requirements.</span>
          </h2>
          <p className="mt-4 max-w-md mx-auto text-lg text-brand-text-slate">
            Contact us today for a confidential consultation and find out how we can assist you with your legal paperwork.
          </p>
          <button
            onClick={() => navigate('/contact', { state: { selectedService: legalService.title } })}
            className={mainCtaClass}
          >
            {legalService.buttonText}
          </button>
        </div>
      </section>
    </div>
  );
};

export default LegalServicesPage;
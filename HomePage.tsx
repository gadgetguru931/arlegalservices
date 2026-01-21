
import React from 'react';
import { useSiteData } from '../../context/SiteDataContext';
import { useNavigate, Link } from 'react-router-dom';
import { Service } from '../../types';

const ServiceHighlight: React.FC<{ service: Service }> = ({ service }) => {
    const navigate = useNavigate();
    const path = service.id === 'legal' ? '/legal-services' : '/services';

    return (
        <Link to={path} className="flex flex-col items-center text-center p-4 group">
            <div className="p-4 bg-brand-navy rounded-full text-brand-gold transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-brand-cyan/30 border border-transparent group-hover:border-brand-cyan/50">
                <service.icon className="h-8 w-8"/>
            </div>
            <h3 className="mt-4 font-semibold text-brand-text-light transition-colors duration-300 group-hover:text-brand-cyan">{service.title}</h3>
        </Link>
    );
};


const HomePage: React.FC = () => {
  const { siteData } = useSiteData();
  const navigate = useNavigate();
  const { homePageContent, contactInfo, services } = siteData;

  const mainCtaClass = "w-full sm:w-auto px-8 py-3 border border-brand-cyan bg-brand-cyan text-base font-bold rounded-md text-white hover:bg-brand-cyan/90 transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-brand-cyan/40";
  const secondaryCtaClass = "w-full sm:w-auto px-8 py-3 border border-brand-cyan text-base font-medium rounded-md text-brand-cyan bg-transparent hover:bg-brand-cyan/10 transition-colors transform hover:scale-105";

  return (
    <div className="bg-transparent">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 text-center z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-brand-text-light">
            <span className="block">{homePageContent.heading}</span>
            <span className="block text-brand-cyan mt-2">Professional &amp; Punctual</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-brand-text-slate">
            {homePageContent.subHeading}
          </p>
          <p className="mt-8 max-w-3xl mx-auto text-xl md:text-2xl font-urdu text-brand-text-light" dir="rtl">
            {homePageContent.introText}
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href={`https://wa.me/${contactInfo.whatsapp}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={mainCtaClass}
            >
              {homePageContent.buttons.whatsapp}
            </a>
            <a 
              href={`tel:${contactInfo.phone}`} 
              className={secondaryCtaClass}
            >
              {homePageContent.buttons.call}
            </a>
          </div>
        </div>
      </section>

      {/* Services Highlight Section */}
      <section className="py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-brand-text-light">Our Core Services</h2>
            <div className="mt-16 grid gap-8 grid-cols-2 sm:grid-cols-4">
                {services.map(service => (
                    <ServiceHighlight key={service.id} service={service} />
                ))}
            </div>
            <div className="text-center mt-16">
                 <button
                  onClick={() => navigate('/services')}
                  className={secondaryCtaClass}
                >
                  {homePageContent.buttons.getService}
                </button>
            </div>
        </div>
      </section>
      
      {/* Call to Action Section */}
      <section className="bg-brand-navy/50">
        <div className="max-w-4xl mx-auto text-center py-20 px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-brand-text-light sm:text-4xl">
            <span className="block">Ready to Get Started?</span>
            <span className="block text-brand-cyan mt-2">Contact Us Today for a Free Consultation.</span>
          </h2>
          <button
            onClick={() => navigate('/contact')}
            className={`mt-10 ${mainCtaClass}`}
          >
            Request a Quote
          </button>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
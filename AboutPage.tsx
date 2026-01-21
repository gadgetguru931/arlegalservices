
import React from 'react';
import { useSiteData } from '../../context/SiteDataContext';
import { LegalIcon } from '../../components/common/Icons';

const AboutPage: React.FC = () => {
  const { siteData } = useSiteData();
  const { aboutPageContent } = siteData;

  return (
    <div className="bg-transparent py-20 sm:py-28">
      <div className="relative">
        <div className="mx-auto max-w-md px-4 text-center sm:max-w-3xl sm:px-6 lg:max-w-7xl lg:px-8">
          <h2 className="text-base font-semibold uppercase tracking-widest text-brand-cyan">{aboutPageContent.title}</h2>
          <p className="mt-2 text-3xl font-extrabold text-brand-text-light tracking-tight sm:text-4xl">
            Your Trusted Partner in Legal and Digital Services
          </p>
          <div className="mt-16 text-left max-w-3xl mx-auto">
            <div className="font-urdu text-center text-2xl text-brand-text-slate leading-relaxed bg-brand-navy/50 border border-brand-text-slate/20 p-8 rounded-lg" dir="rtl">
              <p>{aboutPageContent.philosophy}</p>
            </div>

            <div className="mt-16">
              <div className="flex justify-center">
                <LegalIcon className="h-12 w-12 text-brand-cyan" />
              </div>
              <h3 className="mt-4 text-2xl font-bold text-center text-brand-text-light">Our Core Principles</h3>
              <p className="mt-4 text-lg text-brand-text-slate text-center">
                ہم ایک پروفیشنل پلیٹ فارم ہیں جو فراہم کرتے ہیں:
              </p>
              <ul className="mt-8 space-y-6">
                {aboutPageContent.points.map((point, index) => (
                  <li key={index} className="flex items-start">
                    <div className="flex-shrink-0">
                      <svg className="h-6 w-6 text-brand-cyan" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p className="ml-4 text-lg leading-6 font-medium text-brand-text-light">{point}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-10 text-lg text-brand-text-slate text-center">
                Our commitment is to quality, punctuality, and honesty in every task we undertake.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
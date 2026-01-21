
import React from 'react';

export interface Service {
  id: string;
  title: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  description: string[];
  buttonText: string;
  contactLink: string;
}

export interface HomePageContent {
  heading: string;
  subHeading: string;
  introText: string;
  buttons: {
    whatsapp: string;
    call: string;
    getService: string;
  };
}

export interface AboutPageContent {
  title: string;
  points: string[];
  philosophy: string;
}

export interface ContactInfo {
  whatsapp: string;
  phone: string;
  email: string;
}

export interface CustomerRequest {
  id: string;
  name: string;
  phone: string;
  service: string;
  message: string;
  timestamp: Date;
}

export interface SiteData {
  services: Service[];
  homePageContent: HomePageContent;
  aboutPageContent: AboutPageContent;
  contactInfo: ContactInfo;
}
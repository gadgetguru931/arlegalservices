
import type { SiteData, CustomerRequest } from './types';
import { TranslateIcon, LegalIcon, PhotoIcon, DataEntryIcon, FormIcon, OfficeIcon, FbrIcon, NadraIcon, CVIcon } from './components/common/Icons';

export const INITIAL_SITE_DATA: SiteData = {
  contactInfo: {
    whatsapp: "923107681636",
    phone: "923107681636",
    email: "raheemimtiaz3@gmail.com"
  },
  homePageContent: {
    heading: "Excellence in Legal & Digital Services",
    subHeading: "Document Translation • Legal Assistance • Photo Editing • Data Entry • Form Filling • Microsoft Office Support",
    introText: "ہم آپ کو پروفیشنل لیول پر لیگل اور ڈیجیٹل سروسز فراہم کرتے ہیں۔\n ہر قسم کے ڈاکومنٹس، ترجمہ، فوٹو ایڈیٹنگ، ڈیٹا انٹری اور آفس ورک کے لیے ہم سے رابطہ کریں۔",
    buttons: {
      whatsapp: "Contact on WhatsApp",
      call: "Call Now",
      getService: "Explore Services"
    }
  },
  aboutPageContent: {
    title: "About Us",
    points: [
      "Expert Legal Services",
      "Accurate Document Translation",
      "Reliable Digital Office Support"
    ],
    philosophy: "ہم ایک پروفیشنل پلیٹ فارم ہیں جو معیاری کام، وقت کی پابندی اور ایمانداری پر یقین رکھتے ہیں۔"
  },
  services: [
    {
      id: 'legal',
      title: "Legal & Document Services",
      icon: LegalIcon,
      description: [
        "Legal Document Drafting",
        "Rental & Partnership Deeds",
        "Affidavits & Agreements",
        "Official Paperwork Assistance",
      ],
      buttonText: "Request Legal Service",
      contactLink: "#/legal-services"
    },
    {
      id: 'fbr',
      title: "FBR Services",
      icon: FbrIcon,
      description: [
        "NTN Filer Registration",
        "Trademark Registration",
        "Income Tax Return Filing",
        "Sales Tax Return Filing",
      ],
      buttonText: "Request FBR Service",
      contactLink: "#/contact"
    },
    {
      id: 'nadra',
      title: "NADRA Services Assistance",
      icon: NadraIcon,
      description: [
        "New CNIC Application",
        "Family Registration Certificate (FRC)",
        "Passport Application Assistance",
        "Other NADRA-related Support",
      ],
      buttonText: "Request NADRA Service",
      contactLink: "#/contact"
    },
     {
      id: 'cv',
      title: "Professional CV Writing",
      icon: CVIcon,
      description: [
        "Standard & Professional CVs",
        "Europass CV Format",
        "Custom Cover Letters",
        "CV/Resume Refresh",
      ],
      buttonText: "Request CV Writing",
      contactLink: "#/contact"
    },
    {
      id: 'translation',
      title: "Translation Services",
      icon: TranslateIcon,
      description: [
        "All types of document translation",
        "Legal, personal, and official documents",
        "Urdu to English / English to Urdu",
        "All language translation documents"
      ],
      buttonText: "Request Translation",
      contactLink: "#/contact"
    },
    {
      id: 'photo',
      title: "Photo Editing",
      icon: PhotoIcon,
      description: [
        "CNIC and passport photo enhancement",
        "Professional background removal",
        "Expert photo correction & retouching"
      ],
      buttonText: "Request Photo Editing",
      contactLink: "#/contact"
    },
    {
      id: 'data',
      title: "Data Entry",
      icon: DataEntryIcon,
      description: [
        "Efficient Excel and Word data entry",
        "PDF to Word / Excel conversion",
        "Accurate Urdu and English typing"
      ],
      buttonText: "Request Data Entry",
      contactLink: "#/contact"
    },
    {
      id: 'office',
      title: "Microsoft Office Support",
      icon: OfficeIcon,
      description: [
        "Professional MS Word formatting",
        "Complex MS Excel tasks",
        "Engaging MS PowerPoint presentations"
      ],
      buttonText: "Request Office Support",
      contactLink: "#/contact"
    }
  ]
};

export const MOCK_CUSTOMER_REQUESTS: CustomerRequest[] = [
  { id: '1', name: 'Ahmed Ali', phone: '03009876543', service: 'Translation Services', message: 'I need to translate my Nikah Nama from Urdu to English.', timestamp: new Date() },
  { id: '2', name: 'Fatima Khan', phone: '03211234567', service: 'Legal Services', message: 'Can you draft a rental agreement for my property?', timestamp: new Date(Date.now() - 86400000) },
];
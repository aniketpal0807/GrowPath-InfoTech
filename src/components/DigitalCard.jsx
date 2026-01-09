import React from 'react'
import { CreditCard, QrCode, Share2, Users, Target, CheckCircle } from 'lucide-react';
import Navbar from './Navbar'
import Footer from './Footer'
import Intro from './Intro'
import CardImg from '../assets/image8.avif'

const header = {
    heading:"Design Stunning Digital Cards for Your Brand",
    para:"High-Quality, Branded Digital Assets to Elevate Your Visual Identity",
    showBtn : true
}

// --- SEO Metadata Component ---
const SeoMetadata = () => (
  // Simulates where crucial SEO metadata would be placed (e.g., via React Helmet)
  <div className="sr-only">
    <h1>GrowPath InfoTech: Custom Digital Card Design & Virtual Business Cards</h1>
    <p>We are a leading agency for digital card design, offering virtual business cards and interactive networking solutions. Elevate your brand with a professional digital contact card.</p>
    <p>Digital Business Card, Virtual Contact Card, E-Business Card, Networking Solutions, Digital Branding, Interactive Digital Card, QR Code Generator.</p>
  </div>
);

// --- Content Data ---
const servicesList = [
  {
    icon: CreditCard,
    title: "Custom Digital Identity",
    description: "Designing sleek, premium <strong>Digital Business Cards</strong> that perfectly match your corporate branding and visual identity.",
    keywords: "Digital Business Cards, corporate branding, visual identity"
  },
  {
    icon: QrCode,
    title: "Integrated QR Code Technology",
    description: "Implementing seamless QR code integration for instant sharing and contact saving, making networking effortless and modern.",
    keywords: "QR Code Technology, instant sharing, contact saving, networking"
  },
  {
    icon: Share2,
    title: "Interactive & Shareable Designs",
    description: "Building <strong>Interactive Digital Cards</strong> optimized for easy sharing across all mobile platforms, boosting your reach and professionalism.",
    keywords: "Interactive Digital Cards, shareable designs, mobile platforms"
  },
  {
    icon: Users,
    title: "Team & Enterprise Solutions",
    description: "Scalable solutions for teams and enterprises, ensuring brand consistency and easy management of all employee <strong>Virtual Contact Cards</strong>.",
    keywords: "Enterprise Solutions, team management, Virtual Contact Cards"
  },
];

// --- Helper Icon Components (Using Lucide Imports) ---

// Uses imported CheckCircle icon
const CheckCircleIcon = (props) => <CheckCircle {...props} />;

// Uses imported Lucide Icons
const FeaturePill = ({ icon: Icon, text }) => (
  <div className="flex items-center bg-white border border-amber-200 text-amber-700 px-4 py-2 rounded-full shadow-md transition hover:bg-amber-100">
    <Icon className="w-5 h-5 mr-2" />
    <span className="text-sm font-medium">{text}</span>
  </div>
);

// --- Core Digital Card Services Content Component ---
const DigitalCardServices = () => {
  const ServiceCard = ({ icon: Icon, title, description, keywords }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-500 transform hover:-translate-y-1 border border-gray-100">
      <div className="text-amber-600 mb-4">
        <Icon size={32} />
      </div>
      <h3 className="text-xl font-semibold mb-3 text-gray-900">{title}</h3>
      <p className="text-gray-600 text-sm">
        {description}
        <span className="sr-only">Keywords: {keywords}</span>
      </p>
    </div>
  );

  return (
    <div className="min-h-screen font-sans ">
      
      {/* 1. SEO Metadata for search engine crawlers */}
      <SeoMetadata />

      {/* 3. Introduction & Primary SEO Content Block (H2) */}
      <section className="py-16 md:py-24 bg-gradient-to-b to-amber-50 from-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            The Digital Agency for Next-Gen <span className="text-amber-600">Networking Solutions</span>
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2">
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                GrowPath InfoTech specializes in creating compelling <strong>Digital Business Cards</strong> that revolutionize how you network. Move beyond paper and embrace a dynamic, trackable, and engaging way to share your contact information.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our approach to <strong>Digital Card Design</strong> focuses on seamless user experience, professional aesthetics, and integration with modern **Networking Solutions**. We ensure your <strong>Virtual Contact Card</strong> strengthens your professional <strong>Branding</strong> instantly.
              </p>
              <ul className="mt-6 space-y-3 text-gray-700">
                <li className="flex items-center"><CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" /> No App Required for Sharing</li>
                <li className="flex items-center"><CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" /> Integrated Analytics & Tracking</li>
                <li className="flex items-center"><CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" /> Fully Customized Brand Elements</li>
              </ul>
            </div>
            
            {/* Image Placeholder with Alt Text */}
            <div className="md:w-1/2 flex justify-center p-6 bg-amber-50 rounded-xl">
              <img 
                src={CardImg} 
                alt="Modern Digital Business Card with QR Code and Branding Elements"
                className="rounded-lg shadow-lg w-full h-auto"
                onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/500x350/f59e0b/ffffff?text=E-Business+Card"; }}
              />
            </div>

          </div>
        </div>
      </section>

      {/* 4. Core Services Grid (H2) */}
      <section id="services" className="py-16 md:py-24 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
            Our Digital Card Design & Branding Services
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            From design conceptualization to flawless implementation, we build the perfect <strong>Digital Contact Card</strong> for your brand.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {servicesList.map((service, index) => (
              <ServiceCard 
                key={index}
                icon={service.icon} 
                title={service.title} 
                description={service.description}
                keywords={service.keywords}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. The GrowPath Advantage (Focus on Quality & Authority - E-E-A-T) */}
      <section className="py-16 md:py-24 bg-gradient-to-b to-amber-50 from-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Why Choose GrowPath for Digital Branding and Networking?
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-4xl mx-auto">
            We deliver reliable <strong>Networking Solutions</strong> that simplify sharing and elevate your first impression, guaranteeing impactful <strong>Digital Branding</strong>.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <FeaturePill icon={Target} text="Elevated Professional Branding" />
            <FeaturePill icon={Share2} text="Lightning-Fast Digital Sharing" />
            <FeaturePill icon={QrCode} text="Integrated NFC/QR Solutions" />
            <FeaturePill icon={CreditCard} text="Modern, Premium Aesthetics" />
          </div>
        </div>
      </section>

      {/* 6. Call to Action Footer */}
      <footer className="bg-gradient-to-b from-amber-50 to-white text-gray-700 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
          <h3 className="text-3xl font-bold mb-4">Ready for Your E-Business Card?</h3>
          <p className="text-lg mb-6">
            Start designing your <strong>Virtual Contact Card</strong> today to make networking easier and smarter.
          </p>
          <button className="bg-white text-amber-800 font-bold py-3 px-10 rounded-full shadow-xl hover:bg-gray-200 transition duration-300 transform hover:scale-105">
            Get Your Digital Card Now
          </button>
        </div>
      </footer>
    </div>
  );
};

const DigitalCard = () => {
  return (
    <div>
      <Navbar/>
      <Intro header= {header}/>
      <DigitalCardServices/>
      <Footer/>
    </div>
  )
}

export default DigitalCard

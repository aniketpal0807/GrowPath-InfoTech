import React from 'react'
import { LayoutGrid, TrendingUp, Zap, Users, Monitor, Target, CheckCircle } from 'lucide-react';
import Navbar from './Navbar'
import Footer from './Footer'
import Intro from './Intro'
import UIUXImg from "../assets/UIUX.webp"


const header = {
    heading:"Professional UI/UX Design & Consulting Services",
    para:"Delivering Modern, High-Fidelity UI/UX Prototypes and Strategy",
    showBtn : true
}



// --- SEO Metadata Component ---
const SeoMetadata = () => (
  // Simulates where crucial SEO metadata would be placed (e.g., via React Helmet)
  <div className="sr-only">
    <h1>GrowPath InfoTech: Leading UI/UX Design Agency</h1>
    <p>We are a top UI UX design agency specializing in user research, wireframing, prototyping, and creating high-converting mobile and web interfaces. Get expert user experience consulting.</p>
    <p>User Experience Design, User Interface Design, UX Research, Mobile App Design, Web Design Conversion, Prototyping Services.</p>
  </div>
);

// --- Content Data ---
const servicesList = [
  {
    icon: Users,
    title: "User Research & Strategy",
    description: "Deep-dive user research, persona creation, and journey mapping to define strategies that truly align with user needs and business goals.",
    keywords: "User Research, UX Strategy, Persona Creation, Journey Mapping"
  },
  {
    icon: Monitor,
    title: "Intuitive Interface Design (UI)",
    description: "Creating visually stunning, brand-aligned, and pixel-perfect User Interfaces that ensure clarity, consistency, and engagement across all devices.",
    keywords: "Interface Design, Visual Design, brand-aligned UI, pixel-perfect"
  },
  {
    icon: Zap,
    title: "Prototyping & Testing (UX)",
    description: "Rapid prototyping and iterative user testing (usability testing) to validate designs early, minimizing risk and maximizing product usability.",
    keywords: "Prototyping, Usability Testing, iterative design, product usability"
  },
  {
    icon: Target,
    title: "Conversion Optimization",
    description: "Designing interfaces specifically engineered to improve key metrics, turning visitors into customers through targeted design and clear calls-to-action.",
    keywords: "Conversion Optimization, CTA design, UX conversion"
  },
];

// --- Helper Icon Components (Using Lucide Imports) ---

// Uses imported CheckCircle icon
const CheckCircleIcon = (props) => <CheckCircle {...props} />;

// Uses imported Lucide Icons
const FeaturePill = ({ icon: Icon, text }) => (
  <div className="flex items-center bg-white border border-purple-200 text-purple-700 px-4 py-2 rounded-full shadow-md transition hover:bg-purple-100">
    <Icon className="w-5 h-5 mr-2" />
    <span className="text-sm font-medium">{text}</span>
  </div>
);

// --- Core UI/UX Design Services Content Component ---
const UIUXDesignServices = () => {
  const ServiceCard = ({ icon: Icon, title, description, keywords }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-500 transform hover:-translate-y-1 border border-gray-100">
      <div className="text-purple-600 mb-4">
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
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* 1. SEO Metadata for search engine crawlers */}
      <SeoMetadata />

      {/* 3. Introduction & Primary SEO Content Block (H2) */}
      <section className="py-16 md:py-24 bg-gradient-to-b to-purple-100 from-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            GrowPath InfoTech: Your Leading <span className="text-purple-600">UI/UX Design Agency</span>
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2">
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                We are a dedicated <strong>UI/UX design agency</strong> focused on transforming complex business requirements into simple, beautiful digital experiences. Our expertise in <strong>User Experience (UX) consulting</strong> ensures that every digital product we design is highly usable, accessible, and enjoyable.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We apply proven methodologies like <strong>User-Centered Design</strong> and extensive <strong>User Research</strong> to deliver interfaces that don't just look great, but drive measurable results like increased engagement and higher <strong>conversion rates</strong>. We design for the human, ensuring your product's success.
              </p>
              <ul className="mt-6 space-y-3 text-gray-700">
                <li className="flex items-center"><CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" /> Data-Driven UX Strategy</li>
                <li className="flex items-center"><CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" /> Modern and Clean Interface Design</li>
                <li className="flex items-center"><CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" /> Accessible and Inclusive Design Standards</li>
              </ul>
            </div>
            
            {/* Image Placeholder with Alt Text */}
            <div className="md:w-1/2 flex justify-center p-6 bg-purple-50 rounded-xl">
              <img 
                src={UIUXImg}
                alt="Professional UI UX Design Interface and User Research Process"
                className="rounded-lg shadow-lg w-full h-auto"
                onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/500x350/8b5cf6/ffffff?text=Design+Agency"; }}
              />
            </div>

          </div>
        </div>
      </section>

      {/* 4. Core Services Grid (H2) */}
      <section id="services" className="py-16 md:py-24 bg-gradient-to-b from-purple-100 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
            Our UI/UX Design and Consulting Services
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            From deep <strong>User Research</strong> to final <strong>Interface Design</strong>, we cover the entire product lifecycle to ensure optimal <strong>User Experience</strong>.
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
      <section className="py-16 md:py-24 bg-gradient-to-b to-purple-100 from-whitee">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Why Partner with Our UI UX Design Agency?
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-4xl mx-auto">
            We deliver design assets that are not only beautiful but are rigorously tested for high performance, usability, and <strong>conversion optimization</strong>.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <FeaturePill icon={LayoutGrid} text="Mobile-First Design Focus" />
            <FeaturePill icon={TrendingUp} text="Conversion-Driven Interface" />
            <FeaturePill icon={Users} text="Expert User-Centered Design" />
            <FeaturePill icon={Monitor} text="High-Fidelity Prototyping" />
          </div>
        </div>
      </section>

      {/* 6. Call to Action Footer */}
      <footer className="bg-gradient-to-b from-purple-100 to-white text-gray-700 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
          <h3 className="text-3xl font-bold mb-4">Ready for a Seamless User Experience?</h3>
          <p className="text-lg mb-6">
            Contact the <strong>UI UX design agency</strong> that puts your users first.
          </p>
          <button className="bg-gray-600 text-white font-bold py-3 px-10 rounded-full shadow-xl hover:bg-gray-400 transition duration-300 transform hover:scale-105">
            Discuss Your Design Project
          </button>
        </div>
      </footer>
    </div>
  );
};


const UIUX = () => {
  return (
    <div>
      <Navbar/>
      <Intro header= {header}/>
      <UIUXDesignServices/>
      <Footer/>
    </div>
  )
}

export default UIUX

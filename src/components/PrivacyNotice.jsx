import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Intro from './Intro';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';

// The data for the privacy policy sections
const sections = [
  {
    title: 'Introduction',
    content: (
      <p className="text-gray-600 leading-relaxed">
        This Privacy Notice explains how <strong className="font-bold">GrowPathInfoTech</strong> ("we," "us," or "our") collects, uses, and protects your personal information when you use our website or services. We are committed to protecting your privacy and handling your data in an open and transparent manner.
      </p>
    ),
  },
  {
    title: 'Information We Collect',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed mb-4">We may collect and process the following types of information:</p>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li><strong className="font-semibold">Personal Identification Information:</strong> Name, email address, phone number, and other contact details you provide when you fill out forms or contact us.</li>
          <li><strong className="font-semibold">Technical Data:</strong> IP address, browser type and version, time zone setting, browser plug-in types and versions, operating system, and platform.</li>
          <li><strong className="font-semibold">Usage Data:</strong> Information about how you use our website, products, and services, such as pages visited, links clicked, and search queries.</li>
        </ul>
      </>
    ),
  },
  {
    title: 'How We Use Your Information',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed mb-4">We use the information we collect for various purposes, including:</p>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>To provide and maintain our services.</li>
          <li>To personalize your experience and improve our website.</li>
          <li>To communicate with you, respond to inquiries, and provide customer support.</li>
          <li>To send you marketing and promotional communications (if you have opted in).</li>
          <li>To analyze usage and improve the effectiveness of our services.</li>
          <li>To comply with legal obligations and protect our rights.</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Sharing Your Information',
    content: (
      <p className="text-gray-600 leading-relaxed">
        We do not sell, trade, or rent your personal information to third parties. We may share your data with trusted third-party service providers who assist us in operating our website, conducting our business, or serving our users, as long as those parties agree to keep this information confidential. We may also disclose your information if required by law or to protect our rights.
      </p>
    ),
  },
  {
    title: 'Your Data Protection Rights',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed mb-4">Depending on your location, you may have the following rights regarding your personal data:</p>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li><strong className="font-semibold">Right to Access:</strong> You have the right to request copies of your personal data.</li>
          <li><strong className="font-semibold">Right to Rectification:</strong> You have the right to request that we correct any information you believe is inaccurate.</li>
          <li><strong className="font-semibold">Right to Erasure:</strong> You have the right to request that we erase your personal data, under certain conditions.</li>
          <li><strong className="font-semibold">Right to Restrict Processing:</strong> You have the right to request that we restrict the processing of your personal data, under certain conditions.</li>
          <li><strong className="font-semibold">Right to Object to Processing:</strong> You have the right to object to our processing of your personal data, under certain conditions.</li>
          <li><strong className="font-semibold">Right to Data Portability:</strong> You have the right to request that we transfer the data we have collected to another organization, or directly to you, under certain conditions.</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Cookies',
    content: (
      <p className="text-gray-600 leading-relaxed">
        Our website uses "cookies" to enhance your experience. Cookies are small files placed on your hard drive for record-keeping purposes and to track information about your interaction with our site. You can set your browser to refuse cookies or to alert you when cookies are being sent.
      </p>
    ),
  },
  {
    title: 'Contact Us',
    content: (
      <>
        <p className="text-gray-600 leading-relaxed mb-4">
          If you have any questions about this Privacy Notice or our data practices, please contact us at:
        </p>
        <p className="text-gray-600 font-semibold">
          Email: <a href="mailto:growpathinfotech@gmail.com" className="text-blue-600 hover:underline">careers@growpathinfotech.com</a><br />
          Website: <a href="http://growpathinfotech.com" target="_blank" rel="noopener noreferrer">http://growpathinfotech.com</a>
        </p>
      </>
    ),
  },
];


const PrivacyNotice = () => {
  const [currentYear, setCurrentYear] = useState('');
  const [lastUpdated, setLastUpdated] = useState('');

  useEffect(() => {
    // Get the current year and date on component mount
    const today = new Date();
    setCurrentYear(today.getFullYear().toString());
    setLastUpdated(today.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }));
  }, []); // The empty dependency array ensures this runs only once

  const header = {
    heading:"Privacy Notice",
    para:"GrowPath InfoTech Private Limited....",
    showBtn : false,
}

  return (
    <div className="bg-gray-100 font-sans leading-normal tracking-normal">
      {/* Header */}
    <Navbar/>
    <Intro header = {header}/>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h1 className="text-4xl font-bold text-gray-800 mb-6">Privacy Notice</h1>

          {/* Render sections from the array */}
          {sections.map((section, index) => (
            <section key={index} className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-700 mb-4">{section.title}</h2>
              {section.content}
            </section>
          ))}
          
          <p className="mt-8 text-sm text-gray-500 text-right">
            This Privacy Notice was last updated on <span className="font-semibold">{lastUpdated}</span>.
          </p>
        </div>
      </main>
      <Footer/>
      <ScrollToTop/>
    </div>
  );
};

export default PrivacyNotice;
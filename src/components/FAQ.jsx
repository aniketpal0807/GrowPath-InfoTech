import React, { useState } from 'react';
import { ChevronDown, PlusCircle, MinusCircle } from 'lucide-react';
// Import the Helmet component to manage the document head (for SEO Schema)
import { Helmet } from 'react-helmet-async'; // Use 'react-helmet' if you don't have async

// --- 1. SEO-Optimized FAQ Data (Combined) ---
export const faqData = [
  // --- Existing 15 Questions ---
  {
    question: "What is **Custom Software Development** and how can it grow my **business**?",
    answer: "Custom software development involves building unique applications tailored to your specific business needs. This leads to **streamlined workflows**, better data management, and a significant competitive advantage over off-the-shelf solutions. We specialize in **scalable web and mobile applications**.",
  },
  {
    question: "How long does it take to create a professional **web development** project?",
    answer: "The timeline for a professional web development project varies, but a typical, fully-featured business website takes about **6-12 weeks** from initial concept to launch. Complex projects involving **e-commerce** or custom integrations may take longer.",
  },
  {
    question: "What is a **Digital Business Card** and why is it better than paper?",
    answer: "A digital card (or **e-card**) is a modern, shareable business profile with live links, contact forms, and multimedia. It's **eco-friendly**, always updated, and allows for **instant sharing** via QR code or link, dramatically improving your networking efficiency.",
  },
  {
    question: "Can you help with **Web Design** to ensure my site is **SEO-friendly** and mobile-responsive?",
    answer: "Absolutely. Our web design service focuses on modern **responsive design**, ensuring your site looks perfect on all devices. We implement core **SEO best practices** from the start, including clean code, fast loading speeds, and proper meta-tagging, to help you **rank higher in Google**.",
  },
  {
    question: "What technologies do you use for **modern software development**?",
    answer: "We primarily leverage cutting-edge frameworks like **React** for front-end development, **Node.js/Python** for back-end APIs, and cloud services (AWS/Azure) for hosting, guaranteeing performance and **future-proof scalability**.",
  },
  {
    question: "What is an **MVP (Minimum Viable Product)** and is it right for my startup's **software solution**?",
    answer: "An MVP is the version of a new **software product** with just enough features to satisfy early customers and provide feedback for future **product development**. It’s ideal for **startups** looking to validate a concept, save costs, and accelerate time-to-market.",
  },
  {
    question: "How do you ensure data **security** and **privacy** in the software and **digital card** platforms you build?",
    answer: "We prioritize security by following industry best practices, including using **end-to-end encryption**, secure authentication protocols (**OAuth 2.0**), and regular vulnerability testing to protect both user data and system integrity.",
  },
  {
    question: "Do you provide solutions for **Cloud Infrastructure** and **DevOps** setup?",
    answer: "Yes, we specialize in deploying and managing **scalable cloud environments** using platforms like **AWS**, **Google Cloud**, and **Azure**. This includes setting up automated **CI/CD pipelines** (DevOps) for fast, reliable software updates.",
  },
  {
    question: "Can our company integrate the **Digital Business Card** platform with our existing **CRM**?",
    answer: "Yes, our **digital card solutions** are built with **API integration** capabilities, allowing seamless connection with popular **CRM platforms** (e.g., Salesforce, HubSpot) for automated lead capture and follow-up.",
  },
  {
    question: "What is the role of **UI/UX Design** in **web development** and digital products?",
    answer: "**UI/UX design** (User Interface/User Experience) is critical. It ensures your website and digital products are intuitive, easy to use, and visually appealing, leading to **higher user engagement** and better conversion rates for your **business platform**.",
  },
  {
    question: "What happens after the **software development** phase is complete?",
    answer: "Post-development includes rigorous **Quality Assurance (QA)** testing, deployment to your live environment, and comprehensive team training. We then transition into a structured **maintenance and support** phase to guarantee peak performance.",
  },
  {
    question: "Is your **web design** optimized for **Core Web Vitals** and Google's ranking factors?",
    answer: "Absolutely. We build sites focusing on performance metrics like **Largest Contentful Paint (LCP)** and **Cumulative Layout Shift (CLS)**, ensuring your website provides a fast, stable experience, which is essential for **Google SEO** ranking.",
  },
  {
    question: "Do you offer post-launch maintenance for my new **web development** platform?",
    answer: "Yes, we offer flexible maintenance packages, including security updates, bug fixes, and feature enhancements to ensure your platform remains secure, fast, and up-to-date.",
  },
  {
    question: "What is the cost structure for a **custom digital card** or e-business profile?",
    answer: "The cost is based on the features you require, such as custom design, integration with CRM, and team management tools. We provide a clear, fixed-price quote after the initial consultation.",
  },
  {
    question: "Can an existing business transition to your **custom software solutions**?",
    answer: "Yes. We specialize in smooth transitions and data migration, working to integrate new custom software with your current systems to minimize disruption.",
  },
];

// Constants for initial display count
const INITIAL_COUNT = 5;

// ----------------------------------------------------
// --- SEO SCHEMA GENERATION FUNCTION (Unchanged) ---
// ----------------------------------------------------
const generateFaqSchema = () => {
  // Map the FAQ data into the JSON-LD structure required by Google
  const mainEntity = faqData.map(item => ({
    "@type": "Question",
    // Remove bolding markdown (**) from the question for Schema
    "name": item.question.replace(/\*\*(.*?)\*\*/g, '$1'), 
    "acceptedAnswer": {
      "@type": "Answer",
      // Remove bolding markdown (**) from the answer for Schema
      "text": item.answer.replace(/\*\*(.*?)\*\*/g, '$1')
    }
  }));

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity
  };

  return JSON.stringify(schema);
};
// ------------------------------------


// --- 2. Sub-Component for a single FAQ item (Unchanged) ---
const FaqItem = ({ item, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-4">
      <button
        className="flex justify-between items-center w-full text-left text-lg font-semibold text-gray-700 hover:text-blue-900 focus:outline-none transition duration-300"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${index}`}
      >
        <span dangerouslySetInnerHTML={{ __html: item.question.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
        
        <ChevronDown 
          className={`w-6 h-6 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`} 
        />
      </button>

      <div
        id={`faq-answer-${index}`}
        role="region"
        aria-labelledby={`faq-question-${index}`}
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}
      >
        <p className="pt-2 text-gray-700 bg-blue-50 p-3 rounded-lg border-l-4 border-gray-500 shadow-inner" dangerouslySetInnerHTML={{ __html: item.answer.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
      </div>
    </div>
  );
};


// --- 3. Main FAQ Component (Updated to use Helmet) ---
const FaqComponent = () => {
  const [showAll, setShowAll] = useState(false);

  const displayedFaqs = showAll ? faqData : faqData.slice(0, INITIAL_COUNT);
  const hasMore = faqData.length > INITIAL_COUNT;
  const ButtonIcon = showAll ? MinusCircle : PlusCircle;

  // Generate the schema JSON string
  const schemaJson = generateFaqSchema();

  return (
    // Wrap the component logic in a Fragment or the main div
    <>
      {/* 🔑 SEO IMPLEMENTATION: Use Helmet to inject the Schema script into the document head */}
      <Helmet>
        <script type="application/ld+json">
          {/* This uses the generated JSON string as the content of the script tag */}
          {schemaJson}
        </script>
      </Helmet>

      <div className="container bg-gradient-to-b from-gray-300 to-white mx-auto p-4 md:p-8">
        
        <h2 className="text-4xl font-extrabold text-gray-800 text-center mb-10 border-b-3 pb-2 border-gray-500">
          ❓ Frequently Asked Questions (FAQ)
        </h2>

        <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg p-6 md:p-10">
          
          {displayedFaqs.map((item, index) => (
            <FaqItem key={index} item={item} index={index} />
          ))}

          {hasMore && (
            <div className="mt-8 text-center">
              <button
                onClick={() => setShowAll(!showAll)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-600 text-white font-bold rounded-full shadow-lg hover:bg-gray-700 transition duration-300 transform hover:scale-105 focus:outline-none"
              >
                <ButtonIcon className="w-5 h-5" />
                {showAll ? 'See Less Questions' : `See More (${faqData.length - INITIAL_COUNT})`}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default FaqComponent;
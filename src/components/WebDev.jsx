import React from "react";
import { LayoutGrid, TrendingUp, Code, Zap, Globe, Cpu } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Intro from "./Intro";
import WebDevImg from "../assets/web-development.webp"

const header = {
  heading: "Custom Web Development Services & Solutions",
  para: "Building Responsive, Fast, and SEO-Friendly Websites",
  showBtn: true
};

const SeoMetadata = () => (
  // Note: In a real app, this content would go into HTML <meta> tags via a tool like React Helmet.
  <div className="sr-only">
    {/* Primary SEO H1 keyword repeated for search engines */}
    <h1>GrowPath InfoTech: Your Leading Custom Web Development Company</h1>
    <p>
      We are a top web development company specializing in creating responsive,
      high-performance, and SEO-friendly websites. Get a custom website design
      for top ranking.
    </p>
    {/* Secondary Keywords for content authority */}
    <p>
      Full-Stack Development, E-commerce Solutions, WordPress CMS, Digital
      Transformation, Technical SEO, Website Security.
    </p>
  </div>
);

const servicesList = [
  {
    icon: Code,
    title: "Custom Web Development",
    description:
      "Building scalable, robust, and unique web applications from the ground up using modern Full-Stack technology (React, Node.js, Next.js).",
    keywords:
      "Custom Web Development, Full-Stack Development, scalable applications",
  },
  {
    icon: TrendingUp,
    title: "SEO-Friendly Website Design",
    description:
      "We don't just build sites—we build them to rank. Our foundational SEO ensures high visibility and helps you achieve top ranking in search results.",
    keywords:
      "SEO-Friendly Websites, top ranking, high visibility, technical SEO",
  },
  {
    icon: LayoutGrid,
    title: "E-commerce Solutions",
    description:
      "Launch powerful online stores with seamless payment gateways, intuitive UX, and secure architectures designed for high conversion rates.",
    keywords: "E-commerce Solutions, online stores, high conversion rates",
  },
  {
    icon: Zap,
    title: "Performance & Speed Optimization",
    description:
      "Achieve lighting-fast load times and high Core Web Vitals scores, essential factors for user experience and Google's ranking algorithm.",
    keywords: "Core Web Vitals, speed optimization, high performance",
  },
];
// --- Core Web Development Services Content Component ---

const WebDevelopmentServices = () => {
  const headerHeading =
    "GrowPath InfoTech: Professional Web Design & Development";
  const headerPara =
    "Building Responsive, High-Performance, and SEO-Friendly Websites for Your Business Growth";

  const ServiceCard = ({ icon: Icon, title, description, keywords }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-500 transform hover:-translate-y-1 border border-gray-100">
      <div className="text-indigo-600 mb-4">
        {/* Lucide icons take the size prop */}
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
    <div className="min-h-screen  font-sans">
      {/* 1. SEO Metadata for search engine crawlers */}
      <SeoMetadata />

      {/* 2. Hero Section (H1 is inside the hidden metadata for best practice) 
          NOTE: This section is moved out, as the Intro component will render the main heading.
          I've kept this structure here for context, but it won't be rendered in the final output below
          because the Intro component replaces it. 
      */}

      {/* 3. Introduction & Primary SEO Content Block (H2) - Bolding fixed */}
      <section className="py-16 md:py-24 bg-gradient-to-b to-indigo-100 from-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            The Web Development Company Focused on{" "}
            <span className="text-indigo-600">Your Top Ranking Success</span>
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2">
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                GrowPath InfoTech is more than just a{" "}
                <strong>web development company</strong>; we are your strategic
                digital partners. In today's competitive landscape, merely
                having a website is not enough—it must be a{" "}
                <strong>responsive website design</strong>, a high-performing
                lead generation engine, and be optimized for{" "}
                <strong>top ranking</strong> on Google.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We specialize in crafting bespoke,{" "}
                <strong>custom web development</strong> solutions that align
                perfectly with your business goals. Our process is centered
                around modern standards: security, speed, and clean code,
                ensuring your new site is inherently{" "}
                <strong>SEO-friendly</strong> from the first line of code.
              </p>
              <ul className="mt-6 space-y-3 text-gray-700">
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" />{" "}
                  Guaranteed Responsive Design
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" />{" "}
                  Scalable Full-Stack Architectures
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" />{" "}
                  Core Web Vitals Optimization
                </li>
              </ul>
            </div>

            {/* Image Placeholder with Alt Text */}
            <div className="md:w-1/2 flex justify-center p-6 bg-indigo-50 rounded-xl">
              <img
                src={WebDevImg}
                alt="Digital Transformation and Custom Web Development Process"
                className="rounded-lg shadow-lg w-full h-auto"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://placehold.co/500x350/6366f1/ffffff?text=Web+Dev+Solution";
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Services Grid (H2) - Bolding fixed */}
      <section id="services" className="py-16 md:py-24 bg-gradient-to-b from-indigo-100 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
            Our Core Web Development Services
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            From <strong>custom web development</strong> to enterprise-level{" "}
            <strong>e-commerce solutions</strong>, we cover the full spectrum of
            digital needs.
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

      {/* 5. The GrowPath Advantage (Focus on Quality & Authority - E-E-A-T) - Bolding fixed */}
      <section className="py-16 md:py-24 bg-gradient-to-b to-indigo-100 from-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Why Choose GrowPath as Your Web Development Company?
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-4xl mx-auto">
            We are experts in delivering projects that are not only beautiful
            but are engineered for search engine compliance, ensuring long-term{" "}
            <strong>digital transformation</strong> and market success.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <FeaturePill icon={Cpu} text="Technical SEO Architecture" />
            <FeaturePill icon={Globe} text="Mobile-First Responsive Design" />
            <FeaturePill
              icon={TrendingUp}
              text="Highest Core Web Vitals Scores"
            />
            <FeaturePill icon={Code} text="Clean, Semantic Markup" />
          </div>
        </div>
      </section>

      {/* 6. Call to Action Footer - Bolding fixed */}
      <footer className="bg-gradient-to-b from-indigo-100 to-white text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
          <h3 className="text-3xl text-gray-700 font-bold mb-4">
            Ready to Achieve Top Ranking?
          </h3>

          <p className="text-lg text-gray-500 mb-6">
            Partner with the <strong>web development company</strong> that guarantees
            quality, performance, and visibility.
          </p>

          <button className="bg-gray-700 hover:bg-gray-400 text-white font-bold py-3 px-10 rounded-full shadow-xl  transition duration-300 transform hover:scale-105">
            Share Your Idea Now
          </button>
        </div>
      </footer>
    </div>
  );
};

// --- Helper Components ---

const FeaturePill = ({ icon: Icon, text }) => (
  <div className="flex items-center bg-white border border-indigo-200 text-indigo-700 px-4 py-2 rounded-full shadow-md transition hover:bg-indigo-100">
    <Icon className="w-5 h-5 mr-2" />
    <span className="text-sm font-medium">{text}</span>
  </div>
);

const CheckCircleIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const WebDev = () => {
  return (
    <div>
      <Navbar />
      <Intro header={header} />
      <WebDevelopmentServices />
      <Footer />
    </div>
  );
};

export default WebDev;

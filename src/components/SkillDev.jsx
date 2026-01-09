import React from 'react'
import { BookOpen, TrendingUp, Briefcase, Zap, GraduationCap, CheckCircle } from 'lucide-react';
import Navbar from './Navbar'
import Footer from './Footer'
import Intro from './Intro'
import SkillImg from "../assets/Skill.jpg"

const header = {
    heading:"Professional IT Skill Development & Training",
    para:"Job-Ready Training Programs for Next-Generation IT Professionals",
    showBtn : true
}


// --- SEO Metadata Component ---
const SeoMetadata = () => (
  // Simulates where crucial SEO metadata would be placed (e.g., via React Helmet)
  <div className="sr-only">
    <h1>GrowPath InfoTech: Top IT Skill Development and Training Company</h1>
    <p>We offer industry-recognized IT certification courses, professional skill development programs, and job-ready training for career advancement in software and technology.</p>
    <p>IT Training, Skill Development Courses, Career Advancement, Software Certification, Job-Ready Programs, Upskilling, Data Science Courses, Web Development Training.</p>
  </div>
);

// --- Content Data ---
const servicesList = [
  {
    icon: GraduationCap,
    title: "Professional Certification Courses",
    description: "Enroll in industry-recognized certification programs (e.g., Cloud, DevOps, Security) designed to validate your expertise and boost your market value.",
    keywords: "Certification Courses, Professional Programs, market value"
  },
  {
    icon: BookOpen,
    title: "Hands-on Coding & Software Training",
    description: "Immersive, project-based training in high-demand technologies like Full-Stack Development, Python, and Java, led by expert industry mentors.",
    keywords: "Coding Training, Software Development, Full-Stack, industry mentors"
  },
  {
    icon: TrendingUp,
    title: "Data Science & Analytics Upskilling",
    description: "Master the tools of tomorrow, including Machine Learning, Big Data processing, and advanced analytics, for rapid career advancement.",
    keywords: "Data Science, Machine Learning, career advancement, Upskilling"
  },
  {
    icon: Briefcase,
    title: "Job-Ready Placement Programs",
    description: "Beyond theory, our programs include mock interviews, portfolio review, and guaranteed placement assistance to launch your new career.",
    keywords: "Job-Ready Programs, Placement Assistance, career launch"
  },
];

// --- Helper Icon Components (Using Lucide Imports) ---

// Uses imported CheckCircle icon
const CheckCircleIcon = (props) => <CheckCircle {...props} />;

// Uses imported Lucide Icons
const FeaturePill = ({ icon: Icon, text }) => (
  <div className="flex items-center bg-white border border-teal-200 text-teal-700 px-4 py-2 rounded-full shadow-md transition hover:bg-teal-100">
    <Icon className="w-5 h-5 mr-2" />
    <span className="text-sm font-medium">{text}</span>
  </div>
);

// --- Core Skill Development Services Content Component ---
const SkillDevelopmentServices = () => {
  const ServiceCard = ({ icon: Icon, title, description, keywords }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-500 transform hover:-translate-y-1 border border-gray-100">
      <div className="text-teal-600 mb-4">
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
      <section className="py-16 md:py-24 bg-gradient-to-b to-teal-100 from-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            The <span className="text-teal-600">IT Training</span> Provider for Accelerated Career Growth
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2">
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                GrowPath InfoTech is your partner in <strong>IT Training</strong> and <strong>Skill Development</strong>. We provide structured, comprehensive learning paths designed to achieve rapid <strong>Career Advancement</strong>. We bridge the gap between academic knowledge and industry demands.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our curriculum focuses on developing <strong>Job-Ready</strong> skills in areas like <strong>Software Certification</strong> and emerging technologies. Our expert-led <strong>Skill Development Courses</strong> ensure you gain the hands-on experience and portfolio needed to succeed in the tech industry.
              </p>
              <ul className="mt-6 space-y-3 text-gray-700">
                <li className="flex items-center"><CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" /> 100% Industry-Relevant Curriculum</li>
                <li className="flex items-center"><CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" /> Dedicated Mentor Support & Guidance</li>
                <li className="flex items-center"><CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" /> Portfolio Building for Interviews</li>
              </ul>
            </div>
            
            {/* Image Placeholder with Alt Text */}
            <div className="md:w-1/2 flex justify-center p-6 bg-teal-50 rounded-xl">
              <img 
                src={SkillImg}
                alt="Professional IT Skill Development and Coding Training"
                className="rounded-lg shadow-lg w-full h-auto"
                onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/500x350/14b8a6/ffffff?text=Upskilling+Programs"; }}
              />
            </div>

          </div>
        </div>
      </section>

      {/* 4. Core Services Grid (H2) */}
      <section id="services" className="py-16 md:py-24 bg-gradient-to-b from-teal-100 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
            Our Job-Ready Skill Development Courses
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Focus on practical knowledge and achieve <strong>Software Certification</strong> with our intensive <strong>IT Training</strong> programs.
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
      <section className="py-16 md:py-24 bg-gradient-to-b to-teal-100 from-white ">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Why Choose GrowPath for Your Career Advancement?
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-4xl mx-auto">
            We are dedicated to providing outcome-focused <strong>Skill Development Courses</strong> that guarantee market relevance and professional growth.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <FeaturePill icon={Briefcase} text="100% Placement Support" />
            <FeaturePill icon={Zap} text="Accelerated Learning Tracks" />
            <FeaturePill icon={GraduationCap} text="Industry-Certified Instructors" />
            <FeaturePill icon={TrendingUp} text="Highest Student Success Rate" />
          </div>
        </div>
      </section>

      {/* 6. Call to Action Footer */}
      <footer className="bg-gradient-to-b from-teal-100 to-white text-gray-700 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Become Job-Ready?</h3>
          <p className="text-lg mb-6">
            Explore our <strong>Skill Development Courses</strong> and start your journey towards <strong>Career Advancement</strong> today.
          </p>
          <button className="bg-gray-600 text-white font-bold py-3 px-10 rounded-full shadow-xl hover:bg-gray-400 transition duration-300 transform hover:scale-105">
            View All Courses & Enroll
          </button>
        </div>
      </footer>
    </div>
  );
};

const SkillDev = () => {
  return (
    <div>
      <Navbar/>
      <Intro header= {header}/>
      <SkillDevelopmentServices/>
      <Footer/>
    </div>
  )
}

export default SkillDev

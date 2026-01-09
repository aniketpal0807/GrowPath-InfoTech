import React from 'react'
import Navbar from './Navbar'
import Intro from './Intro'
import Footer from './Footer'
import WebDev from "../assets/svg/web-role-svgrepo-com.svg"
import UiUx from "../assets/svg/user-interface-svgrepo-com.svg"
import Python from "../assets/svg/python-svgrepo-com.svg"
import Java from "../assets/svg/java-svgrepo-com.svg"
import ScrollToTop from "./ScrollToTop"

const header = {
    heading:"The evolution of technology brings greater challenges.",
    para:false,
    showBtn : false
}

const jobOpenings = [
  {
    image: WebDev,
    title: 'Web Developer',
    description: `At Growpath Infotech, we design and develop bespoke websites that are a breeze to navigate on any device, significantly enhancing user experience. We bring to the table robust technical expertise.`,
    link: 'https://docs.google.com/forms/d/e/1FAIpQLScj6xj5OgcmO94lbqmO4fTsVYmAqAF-5Grh9nySidAokXBfiQ/viewform?usp=dialog',
    isOpen: true,
  },
  {
    image: UiUx,
    title: 'UI/UX Designer',
    description: `At Growpath Infotech, we specialize in crafting exceptional UI/UX designs that transform user journeys into seamless and delightful experiences.`,
    link: '/careerpage.html',
    isOpen: false,
  },
  {
    image: Python,
    title: 'Python Developer',
    description: `At Growpath Infotech, we believe a certificate is more than just a document; it's a powerful testament to truly enhanced skills and a launchpad for new opportunities.`,
    link: 'https://docs.google.com/forms/d/e/1FAIpQLSc-0k78wMVgsyuv-oZoA3XeErBWYli_eZazX8adbYIpPIipWg/viewform?usp=dialog',
    isOpen: true,
  },
  {
    image: Java,
    title: 'Java Developer',
    description: `Celebrate life’s special moments with our personalized card services, designed for every occasion—from birthdays and weddings to anniversaries, poojas, and festive events.`,
    link: 'https://docs.google.com/forms/d/e/1FAIpQLSdwPw2qmNddXTUW1r3NJ6bJU1jbNWnM4AuQYGgLnIu35CulYA/viewform?usp=dialog',
    isOpen: true,
  },
];

const JobsSection = () => {
  return (
    <section id="services" className="py-16 px-4 md:px-8 bg-gray-200">
      <div className="container mx-auto text-center mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 underline leading-tight">
          Jobs at GrowPath InfoTech
        </h1>
      </div>

      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {jobOpenings.map((job, index) => (
          <div
            key={index}
            className="bg-white flex flex-col items-center gap-1 justify-start p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2"
          >
            <div className="mb-4">
              <img
                src={job.image}
                alt={job.title}
                className="w-50 mx-auto mb-2"
              />
            </div>
            <h2 className="font-bold text-2xl mb-2 uppercase">{job.title}</h2>
            <p className="text-gray-600 text-sm mb-4">{job.description}</p>
            <a
              href={job.link}
              className={`inline-block px-6 py-3 font-semibold rounded-xl transition-colors duration-300 ${
                job.isOpen
                  ? 'bg-gray-700 text-white hover:bg-gray-500'
                  : 'bg-gray-200 text-gray-700 cursor-not-allowed'
              }`}
            >
              {job.isOpen ? 'Apply Now' : 'No Opening'}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

const Careers = () => {
  return (
    <div>
      <Navbar/>
      <Intro header= {header}/>
      <JobsSection/>
      <Footer/>
      <ScrollToTop/>
    </div>
  )
}

export default Careers

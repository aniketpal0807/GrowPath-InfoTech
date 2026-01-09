import React, { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import WebDev from "../assets/image5.jpg"
import UiUx from "../assets/image6.webp"
import SkillDev from "../assets/image6.jpg"
import DigitalCard from "../assets/image8.avif"
import Card from './Cards'

const cardType = {
    heading:"Our Services",
}

const color = {
    bg:"gray-800",
   text: "white"
}

//https://docs.google.com/forms/d/e/1FAIpQLSdw96qeGGS-UfLl7yiudHJS2G2iWkqFzAooLQVM9wmAoN6ixg/viewform


const servicesData = [
  {
    image: WebDev,
    category: 'Website Development',
    description: `At Growpath Infotech, We design and develop user-friendly, bespoke websites with a results-driven, SEO-focused strategy, bringing robust technical expertise to set you on the path to online success.`,
    link: '/web-development',
  },
  {
    image: UiUx,
    category: 'UI/UX Design',
    description: `At Growpath Infotech, We craft exceptional, research-driven UI/UX designs to create seamless, visually appealing, and highly functional interfaces. Partner with us to elevate your digital presence and drive results.`,
    link: '/uiux-design',
  },
  {
    image: SkillDev,
    category: 'Skill Development',
    description: `At Growpath Infotech, We believe certificates are more than documents. We provide secure, verifiable, and professionally crafted credentials that prove enhanced skills, launching new opportunities and success.`,
    link: '/skill-devlopment',
  },
  {
    image: DigitalCard,
    category: 'Digital Card Design',
    description: `Celebrate your special moments with our personalized card services. We craft beautifully customized invitation and greeting cards for every occasion, ensuring your celebrations leave a lasting impression.`,
    link: '/digital-card',
  },
];


const Services = () => {

  const location = useLocation();

  useLayoutEffect(() => {
    // Check if the URL has a hash after navigation
    if (location.hash === '#services') {
      const element = document.getElementById('services');
      
      if (element) {
        // Scroll smoothly to the target element
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return (
    <div id='services'>
      <Card linktext = "Learn More......" col="4" Color ={color} cardType={cardType} alldata = {servicesData} />
    </div>
  )
}

export default Services

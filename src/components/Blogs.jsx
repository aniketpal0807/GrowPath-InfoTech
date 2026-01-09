import React from 'react'
import Navbar from './Navbar'
import Intro from './Intro'
import Cards from './Cards';
import Footer from './Footer'
import ScrollToTop from "./ScrollToTop"
import Ai from "../assets/ai.png"
import Ux from "../assets/UX.jpg"
import Cc from "../assets/cc.jpg"
import Devop from "../assets/devop.jpeg"
import Cyber from "../assets/cyber.jpeg"
import Mobile from "../assets/mobile.jpeg"

const header = {
    heading:"Latest Insights & Blog Posts",
    para:false,
    showBtn : false
}

const cardType = {
    heading:"Blog Postss",
    para:"Stay up-to-date with our thoughts on the latest trends in software development, technology, and business strategy."
}

const color = {
   bg:"white",
   text: "black"
}

const articles = [
  {
    image: Ai,
    category: 'The Future of AI in Software Development',
    description:
      'Artificial Intelligence is rapidly changing the landscape of software development, from automated testing to code generation and predictive analytics.',
    
  },
  {
    image: Ux,
    category: 'Key UI/UX Design Trends for 2025',
    description:
      'From minimalist design to motion graphics and dark mode interfaces, staying ahead of design trends is crucial for creating engaging user experiences.',

  },
  {
    image: Cc,
    category: 'Cloud Computing: A Game Changer for Businesses',
    description:
      'Cloud technology offers unparalleled scalability, security, and cost-effectiveness. We explore how businesses can leverage the cloud for growth.',
    
  },
  {
    image: Devop,
    category: 'Optimizing Your Workflow with DevOps Best Practices',
    description:
      'Integrating development and operations can lead to faster release cycles, improved collaboration, and higher quality software.',
    
  },
  {
    image: Cyber,
    category: 'Cybersecurity Essentials for Tech Startups',
    description:
      'Protecting your data and your users is non-negotiable. Learn about the fundamental security measures every startup should implement.',
    
  },
  {
    image: Mobile,
    category: 'The Future of Mobile App Development is Cross-Platform',
    description:
      'We explore the advantages of using frameworks like React Native and Flutter to build high-performance applications for both iOS and Android.',
   
  },
];

const Blogs = () => {
  return (
    <div>
      <Navbar/>
      <Intro header= {header}/>
      <Cards col="3" Color ={color} cardType={cardType} alldata = {articles} />
      <Footer/>
      <ScrollToTop/>
    </div>
  )
}

export default Blogs

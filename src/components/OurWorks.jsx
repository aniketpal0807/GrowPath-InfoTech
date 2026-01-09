import React from 'react'
import Navbar from './Navbar'
import Intro from './Intro'
import Footer from './Footer'
import Cards from './Cards'
import Ods from "../assets/ODS.png"
import Ats from "../assets/Ats.png"
import Ecommerce from "../assets/ecommerce.jpg"
import ScrollToTop from "./ScrollToTop"


const header = {
    heading:"GrowPath InfoTech Work",
    para:false,
    showBtn : true,
}

const cardType = {
    heading:"Our Portfolio",
    para:"A showcase of our recent software development projects, built to solve real-world problems and drive business success."
}

const color = {
    bg:"white",
   text: "black"
}

const projects = [
  {
    image: Ods, // You'll need to provide actual image paths
    category: 'ODS (On Demand Service)',
    description:
      'An application connects users with service providers for home tasks like plumbing, cleaning, or electrical work. It allows users to book, schedule, track, and pay for services conveniently through their mobile device, offering a streamlined and efficient solution.',
     link:"https://ods.growpathinfotech.com/"
},
  {
    image: Ats, // You'll need to provide actual image paths
    category: 'ATS Trader (Website)',
    description:
      'ATS Trader manufactures and sells tile adhesive, grout, and epoxy. It likely includes a product catalog with detailed specifications, project showcase galleries, and a blog with tips and guides. The site also likely provides contact information.',
    link:"",
},
  {
    image: Ecommerce, // This might be an icon or a more abstract image
    category: 'E-Commerce Website',
    description:
      'An e-commerce website with order tracking allows customers to buy products online and then monitor their shipment\'s journey in real-time. It typically provides a unique tracking number, updates on the order\'s status, and an estimated delivery date to enhance the customer experience.',
    link:"",
},
];

const OurWorks = () => {
  return (
    <div>
      <Navbar/>
      < Intro header= {header}/>
      <Cards linktext = "ODS is Live Now......" col="3" Color ={color} cardType={cardType} alldata = {projects} />
      <Footer/>
      <ScrollToTop/>
    </div>
  )
}

export default OurWorks

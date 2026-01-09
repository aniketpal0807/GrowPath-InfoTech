import { Helmet } from 'react-helmet-async';
import Navbar from './Navbar'
import Intro from './Intro'
import Slogan from './Slogan'
import Services from './Services'
import InnovationAndDesign from './InnovationAndDesign'
import WhyGrowPath from './WhyGrowpath'
import Opening from './Opening'
import Footer from './Footer'
import ScrollToTop from "./ScrollToTop"
import FaqComponent from './FAQ';
import Logo from "../assets/GrowPath_logo1.png"


const header = {
    heading:"GrowPath InfoTech Private Limited....",
    para:"Software Development Company",
    showBtn : true
}

function Home() {
  return (
    <>
    <Helmet>
        <title>Top Software Development Company | Web & Software Development Services | GrowPath InfoTech</title>
        <meta
          name="description"
          content="GrowPath InfoTech delivers custom software development, specializing in Web, UI/UX, Cloud, and DevOps solutions. Partner with our experts to accelerate your digital growth. Contact us today!"
        />
        <link rel="canonical" href="https://www.growpathinfotech.com/" />
        <meta property="og:title" content="Top Software Development Company | Web & Software Development Services | GrowPath InfoTech" />
        <meta property="og:description" content="GrowPath InfoTech delivers custom software development, specializing in Web, UI/UX, Cloud, and DevOps solutions. Partner with our experts to accelerate your digital growth. Contact us today!" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.growpathinfotech.com/" />
    <meta property="og:image" content={Logo} />
    </Helmet>


    <Navbar/>
    <Intro header= {header}/>
    <Slogan/>
    <Services/>
    <InnovationAndDesign/>
    <WhyGrowPath/>
    <Opening/>
    <FaqComponent/>
    <Footer/>
    <ScrollToTop/>
    </>
  )
}

export default Home

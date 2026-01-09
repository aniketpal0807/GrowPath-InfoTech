import React, { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Mail from "../assets/svg/email-svgrepo-com.svg"
import Linkedin from "../assets/svg/linkedin.svg"
import Youtube from "../assets/svg/youtube.svg"
import Whatsapp from "../assets/svg/whatsapp-svgrepo-com.svg"
import { Link } from 'react-router-dom';

const Footer = () => {

   const location = useLocation();
  
    useLayoutEffect(() => {
      // Check if the URL has a hash after navigation
      if (location.hash === '#contact') {
        const element = document.getElementById('contact');
        
        if (element) {
          // Scroll smoothly to the target element
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, [location]);



  return (
    <footer  className="bg-gray-600 text-gray-300 py-12">
      <div id='contact' className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
       
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8">
          Connect with us!
        </h2>

     
        <div className="flex justify-center space-x-6 mb-12">
          {/* Email Icon */}
          <a href="mailto:careers@growpathinfotech.com"  rel="noopener noreferrer" className="text-white hover:text-blue-400 transition-colors duration-300">
            <img className='w-10 filter-[invert(1)]' src={Mail} alt=""/>
          </a>

          
          <a href="https://www.linkedin.com/company/growpath-infotech/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition-colors duration-300">
           <img className='w-10 filter-[invert(1)]' src={Linkedin} alt="" />
          </a>

         
          <a href="www.youtube.com/@growpath_infotech" target="_blank" rel="noopener noreferrer" className="text-white hover:text-red-600 transition-colors duration-300">
           <img className='w-10 filter-[invert(1)]' src={Youtube} alt=""  />
          </a>

         
          <a href="https://www.whatsapp.com/channel/0029VbBB7CK9cDDdPWamu23h" target="_blank" rel="noopener noreferrer" className="text-white hover:text-green-500 transition-colors duration-300">
           <img className='w-10 filter-[invert(1)]' src={Whatsapp} alt="" />
          </a>
        </div>

       
        <hr className="w-full h-1 bg-white my-5" />

      
        <div className="flex flex-wrap justify-center space-x-4 sm:space-x-6 text-sm mb-6">
          <Link to="/termandcondition" className="hover:text-white transition-colors duration-300">Terms and Conditions</Link>
          <Link to="/privacynotice" className="hover:text-white transition-colors duration-300">Privacy Notice</Link>
          <Link to="/blogs" className="hover:text-white transition-colors duration-300">Articles</Link>
          <Link to="/pagenotfound" className="hover:text-white transition-colors duration-300">SiteMap</Link>
        </div>
 
        <p className="text-sm">
          Copyright &copy; {new Date().getFullYear()}. GrowPath InfoTech Private Limited
        </p>
      </div>
    </footer>
  );
};

export default Footer;
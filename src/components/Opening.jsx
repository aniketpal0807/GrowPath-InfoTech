import React from 'react';
import { Link } from 'react-router-dom';
// Assuming useOnScreen.js is accessible
import useOnScreen from "./useOnScreen"; 

import OpeningImg from "../assets/opening.png";

const OpeningSection = () => {
  // 1. Initialize the hook for the entire section
  const [ref, isVisible] = useOnScreen({ threshold: 0.1 });

  // Base transition classes for all animated elements
  const baseTransitionClasses = "transition-all duration-1000 ease-out";

  // Animation classes for the Image (comes from RIGHT)
  const imageAnimationClasses = `${baseTransitionClasses} ${
    isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
  }`;

  // Animation classes for the Content (comes from LEFT)
  const contentAnimationClasses = `${baseTransitionClasses} ${
    isVisible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
  }`;

  return (
    // 2. Attach the ref to the main wrapper div
    <div 
      ref={ref}
      className="flex flex-col md:flex-row py-20 items-center justify-center p-8 bg-gradient-to-b to-gray-300 from-white overflow-hidden" // Added overflow-hidden
    >
      {/* Image Section - Slides from RIGHT */}
      <div 
        className={`w-[18vw] hidden md:flex justify-center mb-6 md:mb-0 ${imageAnimationClasses}`}
      >
        <img
          src={OpeningImg}
          alt="Illustration of people building together"
          className="w-full max-w-md h-auto rounded-lg shadow-lg"
        />
      </div>

      {/* Content Section - Slides from LEFT */}
      <div 
        className={`w-full md:w-1/2 flex flex-col items-center text-center md:items-start md:text-left md:pl-12 ${contentAnimationClasses}`}
      >
        <div className="mb-6">
          <h3 className="font-bold text-xl md:text-2xl mb-2">
            Looking forward to building great things together!
          </h3>
          <p className="text-gray-600">
            Join us! We're always eager to connect with new individuals on this fulfilling path of continuous learning and shared joy.
          </p>
        </div>

        {/* Button Section */}
        <div>
          <Link
            to="/career"
            className="px-6 py-3 bg-gray-800 text-white font-semibold rounded-full shadow-md hover:bg-gray-500 transition-colors duration-300"
          >
            Explore Opportunities
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OpeningSection;
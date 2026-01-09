import React from 'react';
import useOnScreen from './useOnScreen'; // Assuming useOnScreen.js is in the same directory
import Logo from "../assets/gpi_b.png"

const Slogan = () => {
  // Initialize the hook for the main section container
  const [ref, isVisible] = useOnScreen({
    // Trigger animation when 20% of the section is visible
    threshold: 0.2 
  });

  // Base transition classes for speed and smoothness
  const baseTransitionClasses = "transition-all duration-1000 ease-out";
  
  // 1. Image Animation (Comes from LEFT)
  const imageAnimationClasses = `${baseTransitionClasses} ${
    isVisible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
  }`;

  // 2. Text Animation (Comes from RIGHT)
  const textAnimationClasses = `${baseTransitionClasses} ${
    isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
  }`;

  return (
    <div 
        // Attach the observer ref to the main wrapper
        ref={ref}
        className="bg-gradient-to-b from-white via-gray-300 to-white font-[Inter] text-gray-800 py-10 px-4 sm:px-6 lg:px-8 overflow-hidden" // Added overflow-hidden
    >
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col flex-col-reverse lg:flex-row items-center justify-around space-y-12 lg:space-y-0 lg:space-x-12">
          
          {/* Text Section: Slides from RIGHT */}
          <div 
            className={`flex-1 flex flex-col items-center lg:items-start text-center lg:text-left ${textAnimationClasses}`}
          >
            <h1 className="text-2xl max-w-3xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif mb-6 italic">
              Let's Pinpoint The Ideal Path For Growth.
            </h1>
            
            <p className="text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl lg:text-left">
              Our mission is to help individuals cultivate essential personal and professional skills within the dynamic field of technological development. Our purpose is to forge a vibrant, collaborative structure where students can freely unite, pursuing shared goals that enrich and strengthen the entire GrowPath InfoTech community. We're here to help you navigate your journey to success.
            </p>
          </div>
          
          {/* Image Section: Slides from LEFT */}
          <div 
            className={`flex-shrink-0 ${imageAnimationClasses}`}
          >
            <img 
              src={Logo} 
              alt="GrowPath InfoTech Logo"
              className="w-55 h-50 mb-10 sm:w-65 sm:h-55 lg:w-80 lg:h-70"
            />
          </div> 
        </div>
      </div>
    </div>
  );
};

export default Slogan;
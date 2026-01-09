import React from 'react';
import useOnScreen from './useOnScreen'; // Import the hook
import Flexible from "../assets/svg/flexible.svg" 
import Cost from "../assets/svg/cost.svg" 
import IT from "../assets/svg/experts.svg" 
import Risk from "../assets/svg/estimate.svg" 
import WhyImg from "../assets/why.webp" 


const features = [
  {
    icon: Flexible,
    title: 'On Demand, Flexible',
    description: 'Choose the best-fit remote team as your business demands.',
  },
  {
    icon: Cost,
    title: 'Cost Effective',
    description: 'Derive up to 30% business savings with our competitive offerings.',
  },
  {
    icon: IT,
    title: 'IT Experts',
    description: 'Scale up with engineers skilled across various technology.',
  },
  {
    icon: Risk,
    title: 'Estimate Risk',
    description: 'Achieve success with agile project management and consistent delivery.',
  },
];

const WhyGrowPath = () => {
  // 1. Initialize the hook for the entire section (or the parent container)
  const [ref, isVisible] = useOnScreen({
      // Trigger the animation when 10% of the section is visible
      threshold: 0.1 
  });
  
  // Base classes for animation transition
  const baseTransitionClasses = "transition-all duration-1000 ease-out";
  
  // Animation classes for the Left Text section (slide from LEFT)
  const leftAnimationClasses = `${baseTransitionClasses} ${
      isVisible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
  }`;

  // Animation classes for the Right Image section (slide from RIGHT)
  const rightAnimationClasses = `${baseTransitionClasses} ${
      isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
  }`;

  return (
    <section 
        // 2. Attach the ref to the parent container
        ref={ref} 
        className="bg-gradient-to-b from-gray-100 via-gray-300 to-white py-16 px-4 sm:px-6 lg:px-8 text-white overflow-hidden" // Added overflow-hidden
    >
      <div className="max-w-[80vw] mx-auto flex flex-col md:flex-row items-center md:items-start gap-12">
        
        {/* Left Section: Text and Features (Slides from LEFT) */}
        <div 
          className={`w-full md:w-1/2 flex flex-col items-center ${leftAnimationClasses}`}
        >
          <h2 className="text-3xl text-gray-800 sm:text-4xl font-bold mb-8 text-center md:text-left">
            Why GrowPath InfoTech ?
          </h2>
          <div className="space-y-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-4">
                {/* Note: Invert only works if the SVG fills are dark */}
                <img className='w-8 invert' src={feature.icon} alt="" /> 
                <div>
                  <h3 className="text-xl text-gray-800 font-semibold mb-1">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section: Image (Slides from RIGHT) */}
        <div className="w-full md:w-1/2 h-full m-auto flex items-center justify-center">
          <img
            src={WhyImg}
            alt="Developer working on multiple screens"
            className={`
              ${rightAnimationClasses}
              rounded-lg shadow-[0_4px_14px_hsla(0,4%,65%,0.829)] md:flex hidden object-cover border border-white
            `}
            style={{ maxWidth: '25vw', }}
          />
        </div>
      </div>
    </section>
  );
};

export default WhyGrowPath;
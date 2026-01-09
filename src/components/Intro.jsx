import React, { useState, useEffect } from "react";

const Intro = ({ header }) => {
  // State to track if the component has mounted and the animation should start
  const [isMounted, setIsMounted] = useState(false);

  // Set isMounted to true after the initial render
  useEffect(() => {
    // We use a slight delay (e.g., 50ms) to ensure the initial 'hidden' classes are applied 
    // before the 'visible' classes are added, guaranteeing the transition plays.
    const timer = setTimeout(() => {
      setIsMounted(true);
    }, 50);

    return () => clearTimeout(timer); // Cleanup the timer
  }, []);

  // Base transition classes for speed and smoothness
  const baseTransitionClasses = "transition-all duration-1000 ease-out";

  // H1 Animation: Slides down from the top
  const h1AnimationClasses = `${baseTransitionClasses} ${
    isMounted 
      ? 'translate-y-0 opacity-100' // Final visible state
      : '-translate-y-full opacity-0' // Initial hidden state (upwards)
  }`;

  // H2 Animation: Slides up from the bottom, with a slight delay
  const h2AnimationClasses = `${baseTransitionClasses} delay-200 ${ // Added delay
    isMounted 
      ? 'translate-y-0 opacity-100' // Final visible state
      : 'translate-y-full opacity-0' // Initial hidden state (downwards)
  }`;

  // Button Animation: Optional fade-in with more delay
  const buttonAnimationClasses = `${baseTransitionClasses} delay-500 ${ // Longer delay
    isMounted 
      ? 'opacity-100 scale-100' 
      : 'opacity-0 scale-95'
  }`;

  return (
    <>
      <div className="bg-black/25 min-h-[400px] w-full z-11 absolute top-0"></div>
      <div className="hero text-center sticky top-0 z-10 flex flex-col items-center justify-center"></div>
      
      <div className="flex flex-col w-[80vw] mx-[10vw] mt-5 text-center min-h-[400px] absolute top-0 items-center z-12 justify-center">
        
        {/* H1: Slides in from the TOP */}
        <h1 
          className={`
            text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-white font-bold mb-4
            ${h1AnimationClasses}
          `}
        >
          {header.heading}
        </h1>
        
        {/* H2: Slides in from the BOTTOM */}
        {header.para && 
          <h2 
            className={`
              text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-white
              ${h2AnimationClasses}
            `}
          >
            {header.para}
          </h2>
        } 
        
        {/* Buttons: Fade in after H1 and H2 */}
        {header.showBtn && 
          <div 
            className={`flex text-[10px] md:text-[16px] lg:text-[24px] justify-center items-center gap-3 p-2 mt-8 
              ${buttonAnimationClasses}
            `}
          >
            <a
              href="mailto:growpathinfotech@gmail.com"
              className=" hero-btn fill-button"
            >
              Get in Touch
            </a>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdw96qeGGS-UfLl7yiudHJS2G2iWkqFzAooLQVM9wmAoN6ixg/viewform"
              className=" hero-btn fill-button"
            >
              Start A Project
            </a>
          </div>
        } 
      </div>
    </>
  );
};

export default Intro;
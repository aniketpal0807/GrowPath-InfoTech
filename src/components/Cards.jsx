import React from 'react';
// Assuming useOnScreen.js is accessible
import useOnScreen from "./useOnScreen"; 

const Cards = ({ linktext, col, Color, cardType, alldata }) => {
  // 1. Initialize the hook for the entire cards section
  const [ref, isVisible] = useOnScreen({ threshold: 0.1 });

  // Base transition classes
  const baseTransitionClasses = "transition-all duration-1000 ease-out";

  // Function to determine the correct Tailwind classes based on the card index
  const getAnimationClasses = (index, isVisible) => {
    let initialTransform = '';
    
    // Staggered delay for a nicer effect
    const delayClass = `delay-${index * 200}`; // 0ms, 200ms, 400ms, 600ms

    // Determine direction based on index parity:
    if (index % 2 === 0) { // Cards 0 (1st) and 2 (3rd) are even
      // Slide in from LEFT
      initialTransform = '-translate-x-full';
    } else { // Cards 1 (2nd) and 3 (4th) are odd
      // Slide in from RIGHT
      initialTransform = 'translate-x-full';
    }

    const initialClasses = `${initialTransform} opacity-0`;
    const finalClasses = 'translate-x-0 opacity-100'; // Final position is always center

    return `${baseTransitionClasses} ${delayClass} ${
      isVisible ? finalClasses : initialClasses
    }`;
  };

  return (
    // 2. Attach ref to the section
    <section 
        ref={ref}
        id="services" 
        className={`post-container  p-5 xl:p-10 bg-gradient-to-b from-gray-300 to-white overflow-hidden`} // Added overflow-hidden
    >
      <div className="text-center mb-10">
        <h1 className={`font-bold text-3xl md:text-4xl text-gray-700 lg:text-5xl underline`}>{cardType.heading}</h1>
        {cardType.para && <p className='text-base md:text-lg lg:text-xl text-black p-5 lg:w-3/5 m-auto'>{cardType.para}</p>}
      </div>

      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${col} gap-8`}>
        {alldata.map((data, index) => (
          // 3. Apply animation classes to each card
          <div 
            key={index} 
            className={`
              bg-white text-black p-6 rounded-xl shadow-lg 
              transform transition-transform duration-300 hover:scale-105
              ${getAnimationClasses(index, isVisible)}
            `}
            style={{ transitionDelay: `${index * 150}ms` }} 
          >
            <img
              src={data.image}
              alt={data.category}
              className="w-full h-48 object-cover object-center rounded-md mb-4"
            />
            <h2 className="text-xl font-semibold text-gray-800 mb-2">{data.category}</h2>
            <p className="text-gray-600 text-sm mb-4">{data.description}</p>
            {data.link && <p className="text-sm">
              <a
                href={data.link}
                className="text-blue-500 hover:text-blue-700 font-medium transition-colors duration-300"
              >
                {linktext}
              </a>
            </p>}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Cards;
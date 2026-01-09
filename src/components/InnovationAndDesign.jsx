import React from "react";
// Assuming useOnScreen.js is in the same directory or accessible via path
import useOnScreen from "./useOnScreen";

import User from "../assets/client.webp";
import Agile from "../assets/agile.webp";
import Team from "../assets/team.webp";
import Cloud from "../assets/cloud.jpg";

const contentData = [
  {
    image: User,
    title: "User-Oriented Approach",
    description: `We specialize in crafting custom software solutions, meticulously tailored to your unique requirements. Our approach is designed to foster seamless cooperation and significantly reduce potential conflicts within your operations. By gaining a comprehensive understanding of your specific needs, our highly skilled software developers leverage cutting-edge development tools to engineer products that consistently deliver a superior end-user experience.`,
    imageRight: false,
    direction: "up",
  },
  {
    image: Agile,
    title: "Agile Based Decision Making",
    description: `Our value-driven approach to custom software development is rooted in meticulous strategic planning, ensuring the delivery of consistently high-quality solutions. We maintain rigorous oversight across all critical aspects—including budget, timeline, resources, technology, and security. By adhering to well-tested and measured steps, our expert software developers leverage Agile methodology to guarantee productive and impactful results.`,
    imageRight: true,
    direction: "down",
  },
  {
    image: Team,
    title: "Team Augmentation",
    description: `Our flexible engagement models empower clients to seamlessly access the on-demand expertise of our highly skilled software engineers. With a deep specialization in global software outsourcing, our expert talent pool covers diverse technologies, ensuring your business enhances growth and achieves its objectives through cost-effective short-term and long-term partnerships.`,
    imageRight: false,
    direction: "up",
  },
  {
    image: Cloud,
    title: "Cloud & DevOps",
    description: `Achieve seamless digital transformation for your business processes through our cloud-native and DevOps-centric approach. We are committed to streamlining your automation, enhancing business agility, and delivering exceptional quality services. Partner with us to experience total commitment as we become your trusted software development ally.`,
    imageRight: true,
    direction: "down",
  },
];

const InnovationAndDesign = () => {
  // Use a single ref for the entire container to trigger all animations
  const [ref, isVisible] = useOnScreen({ threshold: 0.05 });

  // Base transition classes
  const baseTransitionClasses = "transition-all duration-1000 ease-out";

  // Function to determine the correct Tailwind classes based on the desired direction
  const getAnimationClasses = (direction, isVisible) => {
    let initialTransform = "";

    // Header Slide From LEFT (-translate-x-full)
    if (direction === "left") {
      initialTransform = "-translate-x-full";
    } 
    // Paragraph Slide From RIGHT (translate-x-full)
    else if (direction === "right") {
      initialTransform = "translate-x-full";
    }
    // Vertical Slides for content blocks
    else if (direction === "up") {
      initialTransform = "-translate-y-24";
    } else if (direction === "down") {
      initialTransform = "translate-y-24";
    }

    const initialClasses = `${initialTransform} opacity-0`;
    const finalClasses = "translate-x-0 translate-y-0 opacity-100"; // Ensure y-translation is also reset

    return `${baseTransitionClasses} ${
      isVisible ? finalClasses : initialClasses
    }`;
  };

  return (
    <section
      ref={ref} // Attach the observer ref to the main container
      className="bg-gradient-to-b from-white via-gray-300 to-white py-12 px-4 md:px-8 overflow-hidden"
    >
      
      {/* Main Heading and Subtitle - Animation Applied Here */}
      <div className="text-center mb-12 overflow-hidden">
        
        {/* H1: Comes from LEFT */}
        <h1 
          className={`
            text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4
            ${getAnimationClasses('left', isVisible)}
          `}
        >
          We've brought innovation directly to your doorstep.
        </h1>
        
        {/* P: Comes from RIGHT */}
        <p 
          className={`
            text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto
            ${getAnimationClasses('right', isVisible)}
          `}
        >
          From concept to code, we apply Design Thinking principles and
          real-world creative solutions, resulting in software that genuinely
          innovates.
        </p>
      </div>

      {/* Content Blocks (Remains the same as before) */}
      <div className="flex flex-wrap gap-15 justify-center items-center">
        {contentData.map((item, index) => (
          <div
            key={index}
            className={`
                flex flex-col rounded-lg w-[550px] p-5 min-h-[500px] items-center gap-8 shadow-[0_4px_14px_hsla(0,4%,65%,0.829)] 
                ${item.imageRight ? "md:flex-col-reverse" : ""}
                ${getAnimationClasses(item.direction, isVisible)}
            `}
          >
            {/* Image */}
            <div className="w-full">
              <img
                src={item.image}
                alt={item.title}
                className="rounded-lg shadow-lg w-full h-50"
              />
            </div>

            {/* Text Content */}
            <div className="w-full text-center md:text-left">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InnovationAndDesign;
import React from 'react'
import Navbar from './Navbar'
import Intro from './Intro'
import Footer from './Footer'
import ScrollToTop from "./ScrollToTop"

const header = {
    heading:"About GrowPath InfoTech",
    para:"A Software Development Company",
    showBtn : false
}


const processSteps = [
  {
    number: 1,
    title: 'Choose',
    description: 'Pick from 2 curated layouts aligned to your brand.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" stroke="currentColor">
        <rect x="3" y="3" width="18" height="18" rx="2" className="stroke-indigo-600" strokeWidth="1.5"></rect>
        <path d="M3 9.5h18M9 3v18" className="stroke-indigo-600" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    number: 2,
    title: 'Convert to live link',
    description: 'We turn your chosen layout into a responsive build.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" stroke="currentColor">
        <path d="M10.5 13.5l3-3M7 7h0a5 5 0 017.07 0l.93.93a5 5 0 010 7.07l-2.12 2.12a5 5 0 01-7.07 0h0" className="stroke-indigo-600" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    number: 3,
    title: 'Adjust',
    description: 'Extra modifications and polishing based on feedback.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" stroke="currentColor">
        <path d="M4 7h16M6 7v10M18 17V7M10 12h4" className="stroke-indigo-600" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    number: 4,
    title: 'Launch',
    description: 'We deploy and handover with documentation.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" stroke="currentColor">
        <path d="M5 19c2-1 5-1 7 1 0-3 2-5 5-6 1-3 1-6-3-9-3 4-6 4-9 5 1 3 1 5 0 9z" className="stroke-indigo-600" strokeWidth="1.5" />
      </svg>
    ),
  },
];

// Data for the "Mission, Vision, and Values" section
const coreValues = [
  {
    title: 'Our Mission',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 4h4" />
      </svg>
    ),
    content: (
      <p className="text-gray-600 text-sm md:text-base">
        To deliver innovative, high-quality, and cost-effective software solutions that drive business growth and provide a competitive edge for our clients worldwide. We are committed to a client-centric approach, leveraging cutting-edge technology to solve real-world problems.
      </p>
    ),
    bgColor: 'bg-indigo-500',
  },
  {
    title: 'Our Vision',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    content: (
      <p className="text-gray-600 text-sm md:text-base">
        To be a globally recognized leader in the software development industry, known for our integrity, innovation, and commitment to excellence. We aim to shape a better future by creating technology that is both transformative and responsible.
      </p>
    ),
    bgColor: 'bg-purple-500',
  },
  {
    title: 'Core Values',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    content: (
      <ul className="list-disc list-inside text-gray-600 text-sm md:text-base space-y-2">
        <li><strong className="text-gray-800">Innovation:</strong> We push the boundaries of technology.</li>
        <li><strong className="text-gray-800">Quality:</strong> We deliver excellence in every line of code.</li>
        <li><strong className="text-gray-800">Integrity:</strong> We operate with honesty and transparency.</li>
        <li><strong className="text-gray-800">Collaboration:</strong> We believe in the power of teamwork.</li>
      </ul>
    ),
    bgColor: 'bg-teal-500',
  },
];

const About = () => {
  return (
    <>
      <section id="who-we-are" className="mx-auto y-900 max-w-6xl px-4 sm:px-6 py-16 lg:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Who we are</h2>
          <p className="mt-6 text-slate-600 leading-relaxed">
            A technology‑oriented, software development company, GrowPath InfoTech provides customized software services. With a highly dedicated team, we deliver standard solutions and undergo all phases of SDLC for dozens of custom projects—planning, designing, creating, testing and delivering. We build software applications and websites with unmatched quality and offer online marketing & website designing solutions. We are open, friendly and dynamic, fostering the latest technology with an excellent working environment. We follow high standards to compete in the fast‑paced global market and create long‑term relationships with our clients.
          </p>
        </div>

        {/* Custom Web Design Process */}
        <div className="mt-12">
          <h3 className="text-center text-xl font-bold text-indigo-700">Custom Web Design Process</h3>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <li key={step.number} className="relative rounded-2xl border border-slate-200 p-6 shadow-sm bg-white">
                <div className="absolute -top-3 left-6 inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white text-sm font-bold shadow">
                  {step.number}
                </div>
                <div className="mt-2">
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-50">
                    {step.icon}
                  </div>
                  <h4 className="text-lg font-semibold">{step.title}</h4>
                  <p className="text-sm text-slate-600">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section id="what-we-do" className="bg-gray-800 py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center justify-center gap-12 lg:grid-cols-2">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">What we do</h2>
              <p className="mt-6 text-slate-100 leading-relaxed">
                Founded with a vision to become a renowned IT services company, SLN Softwares focuses on software application development with multi‑talented expertise. We inculcate innovation into our processes and deliver cost‑effective, quick solutions. Using modern web technologies such as PHP, .NET, ASP, HTML5, ASP.NET, jQuery and JSON, we execute complex IT projects successfully.
              </p>
              <ul className="mt-8 space-y-4">
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor">
                      <path d="M5 12l4 4L19 6" strokeWidth="2" className="stroke-emerald-600" />
                    </svg>
                  </span>
                  <span className='text-slate-100'>
                    <span className="font-semibold text-white">Web Design</span> – clean, responsive interfaces with lasting impressions.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor">
                      <path d="M5 12l4 4L19 6" strokeWidth="2" className="stroke-emerald-600" />
                    </svg>
                  </span>
                  <span className='text-slate-100'>
                    <span className="font-semibold text-white">Web Development</span> – robust portals using SQL, HTML5, ASP.NET, jQuery, JSON.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor">
                      <path d="M5 12l4 4L19 6" strokeWidth="2" className="stroke-emerald-600" />
                    </svg>
                  </span>
                  <span className='text-slate-100'>
                    <span className="font-semibold text-white">E‑commerce</span> – launch online stores with seamless shopping experiences.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor">
                      <path d="M5 12l4 4L19 6" strokeWidth="2" className="stroke-emerald-600" />
                    </svg>
                  </span>
                  <span className='text-slate-100'>
                    <span className="font-semibold text-white">Internet Marketing</span> – SEO, PPC & SMM to achieve high rankings on Google.
                  </span>
                </li>
              </ul>
            </div>
            <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-4 sm:max-w-2xl">
              <div className="rounded-2xl bg-gray-200 border border-slate-900  p-6 shadow-sm">
                <p className="text-sm font-semibold text-black">Design Sprint</p>
                <p className="mt-2 text-sm text-slate-600">Workshops to align goals & UX.</p>
              </div>
              <div className="rounded-2xl border border-slate-900 bg-gray-200 p-6 shadow-sm">
                <p className="text-sm font-semibold text-slate-900">Frontend</p>
                <p className="mt-2 text-sm text-slate-600">React, Vue, Tailwind CSS.</p>
              </div>
              <div className="rounded-2xl border border-slate-900 bg-gray-200 p-6 shadow-sm">
                <p className="text-sm font-semibold text-slate-900">Backend</p>
                <p className="mt-2 text-sm text-slate-600">Node, .NET, PHP, SQL.</p>
              </div>
              <div className="rounded-2xl border border-slate-900 bg-gray-200 p-6 shadow-sm">
                <p className="text-sm font-semibold text-slate-900">QA & Delivery</p>
                <p className="mt-2 text-sm text-slate-600">Automated testing & CI/CD.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR FUNCTIONALITIES */}
      <section id="functionalities" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 lg:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Our Functionalities</h2>
          <p className="mt-6 text-slate-600">
            We provide market‑leading software solutions in domains including healthcare, education, finance, entertainment, retail and law enforcement. We help clients gain high reputation and rankings with quality services built on state‑of‑the‑art technologies.
          </p>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <li className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-lg font-semibold">World‑class services</p>
            <p className="mt-2 text-sm text-slate-600">Expert teams deliver outstanding outcomes.</p>
          </li>
          <li className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-lg font-semibold">Timely deliverables</p>
            <p className="mt-2 text-sm text-slate-600">Predictable timelines with transparent comms.</p>
          </li>
          <li className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-lg font-semibold">Cost‑effective</p>
            <p className="mt-2 text-sm text-slate-600">Optimized solutions and reusable components.</p>
          </li>
          <li className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-lg font-semibold">High quality</p>
            <p className="mt-2 text-sm text-slate-600">Standardized practices and code reviews.</p>
          </li>
          <li className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-lg font-semibold">Highly secure</p>
            <p className="mt-2 text-sm text-slate-600">OWASP‑guided security across the stack.</p>
          </li>
          <li className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-lg font-semibold">Scalable architecture</p>
            <p className="mt-2 text-sm text-slate-600">Cloud‑ready design for future growth.</p>
          </li>
        </ul>
      </section>

      {/* Main Mission/Vision/Values Section */}
      <header className="text-center px-5 mb-12 lg:mb-16 bg-gray-800 py-20">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
          Crafting the Future of Software
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-white max-w-3xl mx-auto">
          We are a team of innovators dedicated to building powerful, scalable, and intuitive software solutions that empower businesses and transform industries.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 m-auto my-20 w-[80vw]">
        {coreValues.map((card, index) => (
          <div key={index} className="card-bg p-8 rounded-3xl shadow-lg border border-gray-200 hover:shadow-2xl transition-shadow duration-300 bg-white">
            <div className={`flex items-center justify-center w-12 h-12 rounded-full ${card.bgColor} text-white mb-4 shadow-md`}>
              {card.icon}
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {card.title}
            </h2>
            {card.content}
          </div>
        ))}
      </section>
    </>
  );
};

const AboutUs = () => {
  return (
    <div className='bg-gray-200'>
      <Navbar/>
      <Intro header= {header}/>
      <About/>
      <Footer/>
      <ScrollToTop/>
    </div>
  )
}

export default AboutUs

import React from 'react';
import Typewriter from './Typewriter';
import { HomeIllustration } from './illustrations';
import { AiFillGithub } from 'react-icons/ai';
import { FaLinkedinIn, FaRegEnvelope } from 'react-icons/fa';

const Home = () => {
  return (
    <section className="relative w-full pt-28 md:pt-36 pb-12 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Hero Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center min-h-[55vh]">
          {/* Hero Left */}
          <div className="text-left space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-normal">
              Hi There! <span className="wave-emoji">👋</span>
            </h1>
            
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              I'M{' '}
              <strong className="text-accent tracking-wide" style={{ textShadow: '0 0 12px rgba(112, 240, 229, 0.4)' }}>
                NAKKA HRUSHIKESH BHANU
              </strong>
            </h2>

            <div className="text-2xl md:text-3xl font-semibold h-16 pt-2">
              <Typewriter
                strings={[
                  'Software Engineer',
                  'AI/ML Engineer',
                  'Python Full Stack Developer',
                  'Open Source Contributor',
                  'AI/ML and Deep Learning enthusiast',
                  'Machine Learning Engineer',
                  'Computer Vision Learner',
                ]}
                typeSpeed={80}
                deleteSpeed={40}
                delayBetween={1800}
              />
            </div>
          </div>

          {/* Hero Right */}
          <div className="flex justify-center">
            <HomeIllustration />
          </div>
        </div>

        {/* Intro Section */}
        <div className="mt-24 md:mt-36 py-12 border-t border-accent/5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
            {/* Intro Text */}
            <div className="md:col-span-2 text-left space-y-6">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white text-center md:text-left">
                LET ME <span className="text-accent">INTRODUCE</span> MYSELF
              </h2>
              <div className="w-20 h-1 bg-accent rounded-full mb-8 mx-auto md:mx-0"></div>

              <p className="text-gray-300 text-lg leading-relaxed">
                I fell in love with programming and I have at least learnt something, I think... 🤷‍♂️
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                I am fluent in classics like <b className="text-accent">C++, Core Java, and Python.</b>
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                My fields of interest are building new &nbsp;
                <b className="text-accent">Web Technologies and Products</b> and also areas related to{' '}
                <b className="text-accent">Machine Learning, Deep Learning, and Artificial Intelligence.</b>
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Whenever possible, I also apply my passion for developing products with{' '}
                <b className="text-accent">SpringBoot, Microservices,</b> and modern JavaScript libraries/frameworks like{' '}
                <b className="text-accent">React.js</b>.
              </p>
            </div>

            {/* Intro Avatar */}
            <div className="flex justify-center">
              <div className="relative w-64 h-64 rounded-full overflow-hidden border-2 border-accent/20 bg-darkbg-lighter/30 flex items-center justify-center p-6 filter drop-shadow-[0_0_15px_rgba(112,240,229,0.15)] hover:border-accent hover:scale-105 transition-all duration-300">
                {/* Custom Inline SVG Geek Avatar */}
                <svg viewBox="0 0 200 200" className="w-full h-full text-accent" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="100" cy="70" r="40" fill="#0f1f23" stroke="#70f0e5" strokeWidth="4" />
                  {/* Glasses */}
                  <rect x="75" y="60" width="20" height="15" rx="3" stroke="#70f0e5" strokeWidth="3" />
                  <rect x="105" y="60" width="20" height="15" rx="3" stroke="#70f0e5" strokeWidth="3" />
                  <line x1="95" y1="67" x2="105" y2="67" stroke="#70f0e5" strokeWidth="3" />
                  {/* Smile */}
                  <path d="M90 85 Q100 95 110 85" stroke="#70f0e5" strokeWidth="3" strokeLinecap="round" />
                  {/* Hair */}
                  <path d="M60 70 Q100 30 140 70 Q100 45 60 70" fill="#70f0e5" />
                  {/* Shoulders */}
                  <path d="M40 160 C40 120, 160 120, 160 160 Z" fill="#0f1f23" stroke="#70f0e5" strokeWidth="4" />
                  <path d="M90 120 L100 135 L110 120 Z" fill="#70f0e5" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Find Me On Section */}
        <div className="mt-20 text-center space-y-6 py-8">
          <h2 className="text-3xl font-extrabold text-white">FIND ME ON</h2>
          <p className="text-gray-300 text-base">
            Feel free to <span className="text-accent">connect</span> with me
          </p>
          <ul className="flex justify-center space-x-6">
            <li>
              <a
                href="https://github.com/Hrushikesh15619848"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-white text-darkbg hover:bg-accent hover:text-darkbg hover:shadow-glow-hover hover:scale-110 transition-all duration-300 border-2 border-transparent hover:border-accent"
                aria-label="GitHub"
              >
                <AiFillGithub className="text-2xl" />
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/nakka-hrushikesh-204718266"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-white text-darkbg hover:bg-accent hover:text-darkbg hover:shadow-glow-hover hover:scale-110 transition-all duration-300 border-2 border-transparent hover:border-accent"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="text-2xl" />
              </a>
            </li>
            <li>
              <a
                href="mailto:2100090154csit@gmail.com"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-white text-darkbg hover:bg-accent hover:text-darkbg hover:shadow-glow-hover hover:scale-110 transition-all duration-300 border-2 border-transparent hover:border-accent"
                aria-label="Email"
              >
                <FaRegEnvelope className="text-2xl" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Home;

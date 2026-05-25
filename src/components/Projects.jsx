import React from 'react';
import Tilt from './Tilt';
import { AiFillGithub } from 'react-icons/ai';
import { FiExternalLink } from 'react-icons/fi';

const Projects = () => {
  const projectList = [
    {
      title: 'E-Visa Processing Website',
      description:
        'Built an intuitive user interface for seamless user interactions. Designed normalized database schemas in MySQL to manage application data and developed an admin dashboard for verifying and approving visa requests.',
      tags: ['Java Full Stack', 'MySQL', 'HTML/CSS/JS', 'Spring Boot'],
      ghLink: 'https://github.com/Hrushikesh15619848',
      demoLink: null,
      imageSvg: (
        <svg viewBox="0 0 400 200" fill="none" className="w-full h-full text-accent" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="200" fill="#0c181c" />
          {/* Grid lines */}
          <line x1="0" y1="50" x2="400" y2="50" stroke="#70f0e5" strokeWidth="0.5" opacity="0.1" />
          <line x1="0" y1="100" x2="400" y2="100" stroke="#70f0e5" strokeWidth="0.5" opacity="0.1" />
          <line x1="0" y1="150" x2="400" y2="150" stroke="#70f0e5" strokeWidth="0.5" opacity="0.1" />
          <line x1="100" y1="0" x2="100" y2="200" stroke="#70f0e5" strokeWidth="0.5" opacity="0.1" />
          <line x1="200" y1="0" x2="200" y2="200" stroke="#70f0e5" strokeWidth="0.5" opacity="0.1" />
          <line x1="300" y1="0" x2="300" y2="200" stroke="#70f0e5" strokeWidth="0.5" opacity="0.1" />
          
          {/* Card Mock */}
          <rect x="60" y="30" width="280" height="140" rx="8" fill="#0f262b" stroke="#70f0e5" strokeWidth="2" />
          {/* Header */}
          <rect x="75" y="45" width="250" height="20" rx="4" fill="#0c181c" />
          <circle cx="90" cy="55" r="4" fill="#ef4444" />
          <circle cx="102" cy="55" r="4" fill="#eab308" />
          <circle cx="114" cy="55" r="4" fill="#22c55e" />
          <rect x="135" y="51" width="100" height="8" rx="2" fill="#70f0e5" opacity="0.4" />
          
          {/* Visa Card Form mock */}
          <rect x="90" y="85" width="100" height="45" rx="4" fill="#14373d" />
          <circle cx="115" cy="108" r="10" fill="#70f0e5" opacity="0.3" />
          <rect x="210" y="85" width="100" height="8" rx="2" fill="#70f0e5" opacity="0.7" />
          <rect x="210" y="100" width="80" height="8" rx="2" fill="#70f0e5" opacity="0.5" />
          <rect x="210" y="115" width="90" height="8" rx="2" fill="#70f0e5" opacity="0.3" />
        </svg>
      ),
    },
    {
      title: 'Medical Imaging & ECG Analysis',
      description:
        'Spearheaded a team effort to deploy machine learning algorithms and deep neural networks for medical diagnostics, focusing on the analysis of heart disease and breast cancer data using advanced imaging techniques.',
      tags: ['Machine Learning', 'Deep Learning', 'Neural Networks', 'Python'],
      ghLink: 'https://github.com/Hrushikesh15619848',
      demoLink: null,
      imageSvg: (
        <svg viewBox="0 0 400 200" fill="none" className="w-full h-full text-accent" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="200" fill="#0c181c" />
          
          {/* ECG Line grid background */}
          <path d="M 0 100 L 120 100 L 130 80 L 140 120 L 150 40 L 160 160 L 170 95 L 180 105 L 190 100 L 400 100" stroke="#0c8086" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
          {/* Bright ECG line */}
          <path d="M 100 100 L 120 100 L 130 70 L 140 130 L 150 30 L 160 170 L 170 90 L 180 110 L 190 100 L 300 100" stroke="#70f0e5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Scanning box */}
          <rect x="250" y="20" width="100" height="60" rx="6" fill="#0f262b" stroke="#70f0e5" strokeWidth="2" opacity="0.8" />
          <path d="M 260 50 L 340 50" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M 280 30 L 320 70" stroke="#22c55e" strokeWidth="1.5" />
          
          {/* Neural Net Nodes in corners */}
          <circle cx="50" cy="50" r="6" fill="#70f0e5" />
          <circle cx="50" cy="150" r="6" fill="#70f0e5" />
          <line x1="50" y1="50" x2="50" y2="150" stroke="#70f0e5" strokeWidth="1" opacity="0.3" />
          <line x1="50" y1="100" x2="100" y2="100" stroke="#70f0e5" strokeWidth="1" opacity="0.3" />
        </svg>
      ),
    },
  ];

  return (
    <section className="relative w-full pt-28 md:pt-36 pb-16">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">
            My Recent <strong className="text-accent">Works</strong>
          </h1>
          <p className="text-gray-300 text-base font-light">
            Here are a few projects I've worked on recently.
          </p>
          <div className="w-20 h-1 bg-accent mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {projectList.map((project, index) => (
            <div key={index} className="h-full">
              <Tilt maxRotation={5} scale={1.01}>
                <div className="flex flex-col h-full bg-darkbg-lighter/25 backdrop-blur-md rounded-xl overflow-hidden border border-accent/15 shadow-glow hover:shadow-glow-hover hover:border-accent/40 transition-all duration-300">
                  {/* Image/SVG banner */}
                  <div className="w-full aspect-[2/1] overflow-hidden border-b border-accent/10">
                    {project.imageSvg}
                  </div>
                  
                  {/* Info */}
                  <div className="p-6 flex flex-col flex-grow text-left space-y-4">
                    <h2 className="text-2xl font-bold text-white tracking-wide">
                      {project.title}
                    </h2>
                    
                    <p className="text-gray-400 text-sm leading-relaxed font-light flex-grow">
                      {project.description}
                    </p>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="bg-accent/10 text-accent text-[11px] font-semibold tracking-wider px-2.5 py-1 rounded-full border border-accent/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4 border-t border-accent/5">
                      <a
                        href={project.ghLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 bg-accent/15 border border-accent/30 text-accent font-medium py-1.5 px-4 rounded text-sm hover:bg-accent hover:text-darkbg transition-all duration-300"
                      >
                        <AiFillGithub className="text-base" /> GitHub
                      </a>
                      
                      {project.demoLink && (
                        <a
                          href={project.demoLink}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 bg-accent/15 border border-accent/30 text-accent font-medium py-1.5 px-4 rounded text-sm hover:bg-accent hover:text-darkbg transition-all duration-300"
                        >
                          <FiExternalLink className="text-base" /> Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Tilt>
            </div>
          ))}
        </div>

        {/* View more repositories banner */}
        <div className="mt-16 text-center">
          <a
            href="https://github.com/Hrushikesh15619848?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-accent border-b border-accent/30 pb-0.5 hover:border-accent hover:text-accent-light transition-colors text-base font-semibold"
          >
            View more repositories on GitHub <FiExternalLink />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;

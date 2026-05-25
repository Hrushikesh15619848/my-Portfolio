import React from 'react';
import { AiOutlineDownload } from 'react-icons/ai';
import { FaGraduationCap, FaBriefcase, FaCertificate } from 'react-icons/fa';

const Resume = () => {
  // Experience Details
  const experiences = [
    {
      role: 'Software Engineer Intern',
      company: 'Bluestock Fintech',
      period: 'Oct 2025 - Nov 2025',
      location: 'Remote',
      bullets: [
        'Contributed to the development of scalable web applications using Java and SQL, supporting core financial data processing features.',
        'Collaborated with the engineering team to design and optimize database schemas, ensuring efficient management of transaction data.',
        'Assisted in debugging and refining user interfaces using HTML, CSS, and JavaScript to improve overall application performance.',
      ],
    },
    {
      role: 'AI-ML Intern',
      company: 'AICTE-Eduskills',
      period: 'Dec 2022 - Feb 2023',
      location: 'Online',
      bullets: [
        'Gained hands-on experience in AI and ML modules, including data preprocessing, model building, and algorithm optimization.',
        'Collaborated on projects to apply machine learning algorithms to real-world datasets for data-driven decision-making.',
        'Evaluated model performance using various metrics essential for AI solutions.',
      ],
    },
  ];

  // Education Details
  const education = [
    {
      degree: 'B.Tech in Computer Science',
      institution: 'KL University',
      period: '2021 - 2025',
      score: '9.09 CGPA',
      location: 'Vijayawada, Andhra Pradesh',
    },
  ];

  // Certifications Details
  const certifications = [
    {
      name: 'Microsoft Azure AZ-900',
      description: 'Foundational cloud concepts and services on the Azure platform.',
    },
    {
      name: 'TensorFlow Developer Certificate',
      description: 'Foundational knowledge in machine learning, deep learning, computer vision, and neural networks.',
    },
  ];

  return (
    <section className="relative w-full pt-28 md:pt-36 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">
            My <strong className="text-accent">Resume</strong>
          </h1>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Download Button Top */}
        <div className="flex justify-center mb-12">
          <a
            href="/resume.pdf"
            download="Nakka_Hrushikesh_Bhanu_Resume.pdf"
            className="flex items-center gap-2 bg-accent text-darkbg font-bold py-2.5 px-6 rounded shadow-glow hover:shadow-glow-hover hover:scale-105 transition-all duration-300"
          >
            <AiOutlineDownload className="text-xl" /> Download CV
          </a>
        </div>

        {/* Interactive CV Container */}
        <div className="bg-darkbg-lighter/20 border border-accent/15 rounded-2xl p-6 md:p-10 text-left space-y-12 shadow-glow">
          
          {/* Work Experience */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3 border-b border-accent/15 pb-2.5">
              <FaBriefcase className="text-accent" /> Work Experience
            </h2>
            
            <div className="space-y-8 pl-2">
              {experiences.map((exp, idx) => (
                <div key={idx} className="relative border-l-2 border-accent/20 pl-6 space-y-2">
                  <div className="absolute w-3.5 h-3.5 bg-accent border-2 border-darkbg rounded-full -left-[8.5px] top-1.5 shadow-[0_0_8px_#70f0e5]"></div>
                  
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <span className="text-accent font-semibold text-sm">{exp.period}</span>
                  </div>
                  
                  <div className="text-gray-400 font-medium text-sm">
                    {exp.company} • {exp.location}
                  </div>
                  
                  <ul className="list-disc list-inside text-gray-300 text-sm space-y-1.5 pl-1 pt-2 font-light">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="leading-relaxed">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3 border-b border-accent/15 pb-2.5">
              <FaGraduationCap className="text-accent" /> Education
            </h2>
            
            <div className="space-y-6 pl-2">
              {education.map((edu, idx) => (
                <div key={idx} className="relative border-l-2 border-accent/20 pl-6 space-y-2">
                  <div className="absolute w-3.5 h-3.5 bg-accent border-2 border-darkbg rounded-full -left-[8.5px] top-1.5 shadow-[0_0_8px_#70f0e5]"></div>
                  
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                    <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                    <span className="text-accent font-semibold text-sm">{edu.period}</span>
                  </div>
                  
                  <div className="text-gray-300 font-medium text-sm">
                    {edu.institution} • <span className="text-accent">{edu.score}</span>
                  </div>
                  
                  <p className="text-gray-400 text-sm font-light pt-1">{edu.location}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3 border-b border-accent/15 pb-2.5">
              <FaCertificate className="text-accent" /> Certifications
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pl-2">
              {certifications.map((cert, idx) => (
                <div key={idx} className="bg-darkbg-lighter/35 border border-accent/10 rounded-lg p-5 hover:border-accent/40 transition-colors">
                  <h3 className="font-bold text-white text-base mb-1.5">{cert.name}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed font-light">{cert.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Download Button Bottom */}
        <div className="flex justify-center mt-12">
          <a
            href="/resume.pdf"
            download="Nakka_Hrushikesh_Bhanu_Resume.pdf"
            className="flex items-center gap-2 bg-accent text-darkbg font-bold py-2.5 px-6 rounded shadow-glow hover:shadow-glow-hover hover:scale-105 transition-all duration-300"
          >
            <AiOutlineDownload className="text-xl" /> Download CV
          </a>
        </div>

      </div>
    </section>
  );
};

export default Resume;

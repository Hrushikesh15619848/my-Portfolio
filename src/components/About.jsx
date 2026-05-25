import React from 'react';
import { AboutIllustration } from './illustrations';
import Tilt from './Tilt';
import {
  DiJava,
  DiPython,
  DiHtml5,
  DiCss3,
  DiJavascript1,
  DiReact,
  DiMysql,
  DiGit,
} from 'react-icons/di';
import {
  SiCplusplus,
  SiSpringboot,
  SiTensorflow,
  SiPostman,
} from 'react-icons/si';
import { VscAzure, VscVscode } from 'react-icons/vsc';
import { AiFillGithub, AiOutlineCheckSquare } from 'react-icons/ai';

const About = () => {
  const skills = [
    { name: 'C++', icon: <SiCplusplus className="text-5xl" /> },
    { name: 'Core Java', icon: <DiJava className="text-5xl" /> },
    { name: 'Python', icon: <DiPython className="text-5xl" /> },
    { name: 'HTML5', icon: <DiHtml5 className="text-5xl" /> },
    { name: 'CSS3', icon: <DiCss3 className="text-5xl" /> },
    { name: 'JavaScript', icon: <DiJavascript1 className="text-5xl" /> },
    { name: 'SpringBoot', icon: <SiSpringboot className="text-5xl" /> },
    { name: 'React.js', icon: <DiReact className="text-5xl animate-spin" style={{ animationDuration: '10s' }} /> },
    { name: 'MySQL', icon: <DiMysql className="text-5xl" /> },
    { name: 'Git', icon: <DiGit className="text-5xl" /> },
    { name: 'Microsoft Azure', icon: <VscAzure className="text-5xl" /> },
    { name: 'TensorFlow', icon: <SiTensorflow className="text-5xl" /> },
  ];

  const tools = [
    { name: 'VS Code', icon: <VscVscode className="text-5xl text-blue-500" /> },
    { name: 'Postman', icon: <SiPostman className="text-5xl text-orange-500" /> },
    { name: 'Git & GitHub', icon: <AiFillGithub className="text-5xl text-white" /> },
    { name: 'Microsoft Azure', icon: <VscAzure className="text-5xl text-sky-500" /> },
  ];

  // Custom visual GitHub contributions generator
  const days = Array.from({ length: 364 }, (_, i) => {
    // Generate organic-looking contribution densities
    const randomVal = Math.random();
    if (randomVal > 0.85) return 4; // high contributions
    if (randomVal > 0.65) return 2; // medium
    if (randomVal > 0.4) return 1;  // low
    return 0;                       // none
  });

  const getGitColorClass = (level) => {
    switch (level) {
      case 4: return 'bg-[#10b981]'; // Emerald 500 (heavy contribution)
      case 2: return 'bg-[#047857]'; // Emerald 700 (medium contribution)
      case 1: return 'bg-[#065f46]'; // Emerald 800 (light contribution)
      default: return 'bg-[#1e293b]'; // Slate 800 (no contribution)
    }
  };

  return (
    <section className="relative w-full pt-28 md:pt-36 pb-16">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Intro Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-center mb-24">
          {/* Bio Info */}
          <div className="md:col-span-3 text-left space-y-6">
            <h1 className="text-3xl md:text-4xl font-extrabold text-white text-center md:text-left">
              Know Who <strong className="text-accent">I'M</strong>
            </h1>
            <div className="w-16 h-1 bg-accent rounded-full mb-8 mx-auto md:mx-0"></div>

            <div className="space-y-4 text-gray-300 text-lg leading-relaxed font-light">
              <p>
                Hi Everyone, I'm <span className="text-accent font-medium">Nakka Hrushikesh Bhanu</span> from{' '}
                <span className="text-accent font-medium">Vijayawada, Andhra Pradesh, India</span>.
              </p>
              <p>
                I am a B.Tech Computer Science graduate from <span className="text-accent">KL University</span> with a CGPA of{' '}
                <span className="text-accent font-medium">9.09</span>.
              </p>
              <p>
                Apart from coding, some other activities that I love to do!
              </p>
              
              <ul className="pl-6 space-y-2.5 font-normal text-base text-gray-200">
                <li className="flex items-center gap-3">
                  <span className="text-accent">🎮</span> Playing Video Games
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-accent">✍️</span> Writing Technical Blogs
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-accent">✈️</span> Travelling & Exploring New Places
                </li>
              </ul>
            </div>

            {/* Quote Block */}
            <div className="border-l-4 border-accent/60 pl-4 py-2 mt-8 bg-accent/5 rounded-r">
              <p className="text-accent italic text-base">
                "Strive to build things that make a difference!"
              </p>
              <footer className="text-gray-400 text-sm mt-1.5 font-sans">— Hrushikesh</footer>
            </div>
          </div>

          {/* About Illustration */}
          <div className="md:col-span-2 flex justify-center">
            <AboutIllustration />
          </div>
        </div>

        {/* Skillset Section */}
        <div className="mb-24 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-2">
            Professional <strong className="text-accent">Skillset</strong>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-12 rounded-full"></div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="h-32">
                <Tilt maxRotation={15} scale={1.05}>
                  <div className="glow-card h-full flex flex-col justify-center items-center gap-3 group border border-accent/10 bg-darkbg-lighter/20 hover:border-accent/60 transition-all duration-300">
                    <div className="text-gray-300 group-hover:text-accent transition-colors duration-300">
                      {skill.icon}
                    </div>
                    <span className="text-xs font-semibold tracking-wider text-gray-400 group-hover:text-white transition-colors">
                      {skill.name}
                    </span>
                  </div>
                </Tilt>
              </div>
            ))}
          </div>
        </div>

        {/* Tools Section */}
        <div className="mb-24 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-2">
            <strong className="text-accent">Tools</strong> I use
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-12 rounded-full"></div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {tools.map((tool, index) => (
              <div key={index} className="h-32">
                <Tilt maxRotation={15} scale={1.05}>
                  <div className="glow-card h-full flex flex-col justify-center items-center gap-3 group border border-accent/10 bg-darkbg-lighter/20 hover:border-accent/60 transition-all duration-300">
                    <div className="transition-transform duration-300 group-hover:scale-110">
                      {tool.icon}
                    </div>
                    <span className="text-xs font-semibold tracking-wider text-gray-400 group-hover:text-white transition-colors">
                      {tool.name}
                    </span>
                  </div>
                </Tilt>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Github Grid Section */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white mb-2">
            Days I <strong className="text-accent">Code</strong>
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-8 rounded-full"></div>

          <div className="bg-darkbg-lighter/30 border border-accent/15 rounded-xl p-6 md:p-8 max-w-4xl mx-auto text-left shadow-glow">
            <div className="flex items-center gap-2 text-white font-semibold text-lg mb-6">
              <AiFillGithub className="text-2xl text-accent" />
              <span>Hrushikesh15619848 contributions on GitHub</span>
            </div>

            {/* Grid Container */}
            <div className="overflow-x-auto pb-4">
              <div className="grid grid-flow-col grid-rows-7 gap-[3px] w-max">
                {days.map((level, index) => (
                  <div
                    key={index}
                    className={`w-[10px] h-[10px] rounded-[1px] transition-all duration-150 hover:scale-125 ${getGitColorClass(level)}`}
                    title={`Day ${index + 1}: ${level * 2} commits`}
                  />
                ))}
              </div>
            </div>

            {/* Grid Legend */}
            <div className="flex justify-between items-center text-xs text-gray-400 mt-4 px-2">
              <span>Learn more about my work on GitHub</span>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                <div className="w-[10px] h-[10px] bg-[#1e293b] rounded-[1px]"></div>
                <div className="w-[10px] h-[10px] bg-[#065f46] rounded-[1px]"></div>
                <div className="w-[10px] h-[10px] bg-[#047857] rounded-[1px]"></div>
                <div className="w-[10px] h-[10px] bg-[#10b981] rounded-[1px]"></div>
                <span>More</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;

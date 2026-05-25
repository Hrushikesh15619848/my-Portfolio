import React from 'react';
import { AiFillGithub, AiOutlineTwitter } from 'react-icons/ai';
import { FaLinkedinIn, FaRegEnvelope } from 'react-icons/fa';

const Footer = () => {
  let date = new Date();
  let year = date.getFullYear();

  return (
    <footer className="bg-darkbg-dark/80 backdrop-blur-sm border-t border-accent/10 py-6 text-gray-400 text-sm mt-auto">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-center text-center">
        {/* Credit */}
        <div className="md:text-left">
          <h3>Designed and Developed by Nakka Hrushikesh Bhanu</h3>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <h3>Copyright © {year} NHB</h3>
        </div>

        {/* Social Icons */}
        <div className="md:text-right">
          <ul className="flex justify-center md:justify-end space-x-4">
            <li>
              <a
                href="https://github.com/Hrushikesh15619848"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-accent transition-all duration-300 hover:scale-110 inline-block p-1.5 bg-darkbg-lighter/40 rounded-full border border-accent/10 hover:border-accent hover:shadow-[0_0_8px_#70f0e5]"
                aria-label="GitHub"
              >
                <AiFillGithub className="text-lg" />
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/nakka-hrushikesh-204718266"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-accent transition-all duration-300 hover:scale-110 inline-block p-1.5 bg-darkbg-lighter/40 rounded-full border border-accent/10 hover:border-accent hover:shadow-[0_0_8px_#70f0e5]"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="text-lg" />
              </a>
            </li>
            <li>
              <a
                href="mailto:2100090154csit@gmail.com"
                className="text-white hover:text-accent transition-all duration-300 hover:scale-110 inline-block p-1.5 bg-darkbg-lighter/40 rounded-full border border-accent/10 hover:border-accent hover:shadow-[0_0_8px_#70f0e5]"
                aria-label="Email"
              >
                <FaRegEnvelope className="text-lg" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

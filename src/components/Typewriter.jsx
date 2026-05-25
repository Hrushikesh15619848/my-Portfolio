import React, { useState, useEffect } from 'react';

const Typewriter = ({
  strings = [],
  typeSpeed = 100,
  deleteSpeed = 50,
  delayBetween = 1500,
}) => {
  const [currentText, setCurrentText] = useState('');
  const [stringIndex, setStringIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (strings.length === 0) return;

    let timer;
    const fullText = strings[stringIndex];

    if (!isDeleting) {
      // Typing
      if (currentText !== fullText) {
        timer = setTimeout(() => {
          setCurrentText(fullText.substring(0, currentText.length + 1));
        }, typeSpeed);
      } else {
        // Finished typing, wait then start deleting
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, delayBetween);
      }
    } else {
      // Deleting
      if (currentText !== '') {
        timer = setTimeout(() => {
          setCurrentText(fullText.substring(0, currentText.length - 1));
        }, deleteSpeed);
      } else {
        // Finished deleting, move to next string
        setIsDeleting(false);
        setStringIndex((prev) => (prev + 1) % strings.length);
      }
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, stringIndex, strings, typeSpeed, deleteSpeed, delayBetween]);

  return (
    <span className="inline-flex items-center">
      <span className="text-accent font-bold">{currentText}</span>
      <span className="w-1.5 h-6 bg-accent ml-1 animate-pulse" style={{ animationDuration: '0.8s' }}></span>
    </span>
  );
};

export default Typewriter;

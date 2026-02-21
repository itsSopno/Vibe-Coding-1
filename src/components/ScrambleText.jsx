import React, { useState, useEffect } from 'react';
import gsap from 'gsap';

const ScrambleText = ({ text, className, delay = 0 }) => {
    const [displayText, setDisplayText] = useState("");
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*$@!0123456789";

    useEffect(() => {
        let iteration = 0;
        let interval = null;

        const startScramble = () => {
            interval = setInterval(() => {
                setDisplayText(prev =>
                    text.split("")
                        .map((char, index) => {
                            if (index < iteration) return text[index];
                            return characters[Math.floor(Math.random() * characters.length)];
                        })
                        .join("")
                );

                if (iteration >= text.length) {
                    clearInterval(interval);
                }

                iteration += 1 / 3;
            }, 30);
        };

        const timer = setTimeout(startScramble, delay * 1000);

        return () => {
            clearInterval(interval);
            clearTimeout(timer);
        };
    }, [text, delay]);

    return <span className={className}>{displayText}</span>;
};

export default ScrambleText;

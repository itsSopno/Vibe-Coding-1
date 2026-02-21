import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
    const dotRef = useRef(null);
    const followerRef = useRef(null);

    useEffect(() => {
        const dot = dotRef.current;
        const follower = followerRef.current;

        const moveCursor = (e) => {
            const { clientX, clientY } = e;

            // Instant dot
            gsap.set(dot, { x: clientX, y: clientY });

            // Smooth follower with magnetic stickiness
            const magneticElement = e.target.closest('.magnetic-item');

            if (magneticElement) {
                const rect = magneticElement.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;

                // Stick to the center of the magnetic item
                gsap.to(follower, {
                    x: centerX,
                    y: centerY,
                    width: rect.width + 20,
                    height: rect.height + 20,
                    borderRadius: '8px',
                    duration: 0.4,
                    ease: "power2.out"
                });

                // Magnetic pull effect on the content itself
                const xMove = (clientX - centerX) * 0.3;
                const yMove = (clientY - centerY) * 0.3;
                gsap.to(magneticElement, {
                    x: xMove,
                    y: yMove,
                    duration: 0.4,
                    ease: "power2.out"
                });
            } else {
                // Reset to normal follow
                gsap.to(follower, {
                    x: clientX,
                    y: clientY,
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    duration: 0.6,
                    ease: "power3.out"
                });
            }
        };

        const handleHover = (e) => {
            if (e.target.closest('a, button, .cursor-pointer')) {
                gsap.to(follower, { scale: 1.5, opacity: 1, duration: 0.3 });
            } else {
                gsap.to(follower, { scale: 1, opacity: 0.5, duration: 0.3 });
            }
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mouseover', handleHover);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleHover);
        };
    }, []);

    return (
        <>
            <div ref={dotRef} className="custom-cursor-dot -translate-x-1/2 -translate-y-1/2" />
            <div ref={followerRef} className="custom-cursor-follower -translate-x-1/2 -translate-y-1/2" />
        </>
    );
};

export default CustomCursor;

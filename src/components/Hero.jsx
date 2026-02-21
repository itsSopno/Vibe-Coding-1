import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const videoRef = useRef(null);
    const characters = "VELOCITY".split("");

    useEffect(() => {
        const letters = textRef.current.querySelectorAll('.letter');

        // Shear and slide effect on scroll
        gsap.to(letters, {
            skewX: -20,
            x: (i) => i * 10,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: 1,
            }
        });

        // Mouse responsive parallax for video background
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const xPos = (clientX / window.innerWidth - 0.5) * 40;
            const yPos = (clientY / window.innerHeight - 0.5) * 40;

            gsap.to(videoRef.current, {
                x: -xPos,
                y: -yPos,
                duration: 1,
                ease: "power2.out"
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative min-w-[100vw] h-screen flex items-center justify-center overflow-hidden bg-carbon-black section-panel telemetry-grid scanline"
        >
            {/* Background Carbon Fiber Overlay */}
            <div className="absolute inset-0 z-0 opacity-20 carbon-fiber" />

            {/* Parallax Video Background */}
            <div ref={videoRef} className="absolute inset-0 z-0 opacity-40 scale-110">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover grayscale brightness-50 contrast-125"
                >
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-formula-one-car-racing-on-a-track-4033-large.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-carbon-black via-transparent to-carbon-black" />
            </div>

            {/* Glitch Typography Layers */}
            <div className="relative z-10 select-none pointer-events-none w-full text-center shear-text">
                {/* RGB Glitch Layers */}
                <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] md:text-[25vw] font-black italic tracking-tighter leading-none text-red-500/30 whitespace-nowrap glitch-red">
                    VELOCITY
                </h1>
                <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] md:text-[25vw] font-black italic tracking-tighter leading-none text-blue-500/30 whitespace-nowrap glitch-blue">
                    VELOCITY
                </h1>

                {/* Main Split Text */}
                <h1
                    ref={textRef}
                    className="relative text-[20vw] md:text-[25vw] font-black italic tracking-tighter leading-none text-mask-video mix-blend-screen whitespace-nowrap"
                    style={{
                        backgroundImage: 'url("https://images.unsplash.com/photo-1541139434812-78d102029b53?auto=format&fit=crop&q=80&w=1500")',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}
                >
                    {characters.map((char, i) => (
                        <span key={i} className="letter">{char}</span>
                    ))}
                </h1>
            </div>

            {/* HUD Overlay */}
            <div className="absolute bottom-10 left-10 md:left-20 glass-panel glass-panel-glow p-6 rounded-lg pointer-events-none">
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-electric-blue font-bold">Glitch Status: Detected</span>
                    <span className="text-2xl font-mono font-bold tracking-tight">SIG_ERROR 0x42F</span>
                </div>
            </div>
        </section>
    );
};

export default Hero;

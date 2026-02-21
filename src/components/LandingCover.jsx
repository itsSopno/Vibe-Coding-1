import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const LandingCover = ({ onEnter }) => {
    const videoRef = useRef(null);
    const contentRef = useRef(null);
    const containerRef = useRef(null);
    const [isMuted, setIsMuted] = useState(true);

    const handleEnter = () => {
        const tl = gsap.timeline({ onComplete: onEnter });

        tl.to(contentRef.current, {
            y: -100,
            opacity: 0,
            duration: 1,
            ease: "power3.inOut"
        });

        tl.to(containerRef.current, {
            clipPath: "circle(0% at 50% 50%)",
            duration: 1.5,
            ease: "power4.inOut"
        }, "-=0.5");
    };

    return (
        <div ref={containerRef} className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-black" style={{ clipPath: "circle(100% at 50% 50%)" }}>
            {/* Immersive Background Video */}
            <video
                ref={videoRef}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-60 scale-110"
            >
                <source src="https://assets.mixkit.co/videos/preview/mixkit-formula-one-car-racing-on-a-track-4033-large.mp4" type="video/mp4" />
            </video>

            <div className="absolute inset-0 bg-black/40" />

            {/* Asymmetric Awwwards Typography */}
            <div ref={contentRef} className="relative z-10 w-full h-full flex items-center justify-center px-10 md:px-20">
                <div className="grid grid-cols-12 w-full max-w-7xl items-center">
                    <div className="col-span-12 md:col-span-8 space-y-6">
                        <span className="text-ultra-thin text-electric-blue block mb-2">The Overture Sequence</span>
                        <h1 className="text-8xl md:text-[12rem] font-black italic tracking-tighter leading-[0.8] text-white/95">
                            PROJECT <br />
                            <span className="font-serif-italic text-electric-blue ml-[2vw]">F1_</span>
                        </h1>
                    </div>

                    <div className="col-span-12 md:col-span-4 flex flex-col items-start md:mt-40 gap-8">
                        <p className="text-white/40 text-sm md:text-base font-medium leading-relaxed max-w-xs border-l border-white/10 pl-6 capitalize">
                            Experimental digital experience exploring the limits of human reaction and mechanical soul.
                        </p>

                        <button
                            onClick={handleEnter}
                            className="group relative flex items-center gap-4 cursor-pointer"
                        >
                            <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-700">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="rotate-[-45deg] group-hover:rotate-0 transition-transform duration-700">
                                    <path d="M4 10H16M16 10L12 6M16 10L12 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-white/60">Initialize Grid</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Audio Toggle */}
            <button
                onClick={() => setIsMuted(!isMuted)}
                className="absolute bottom-10 right-10 z-30 flex items-center gap-4 group"
            >
                <span className="text-[8px] font-bold tracking-[0.3em] uppercase text-white/20 group-hover:text-white transition-colors">
                    {isMuted ? "Audio: Muted" : "Audio: Live"}
                </span>
                <div className="flex gap-0.5 h-3 items-end">
                    {[1, 2, 3].map(i => (
                        <div key={i} className={`w-[1px] bg-white/20 ${!isMuted ? 'animate-bounce' : ''}`} style={{ height: `${i * 30}%`, animationDelay: `${i * 0.2}s` }} />
                    ))}
                </div>
            </button>

            {/* Bottom Credits */}
            <div className="absolute bottom-10 left-10 text-[8px] font-bold tracking-[0.4em] uppercase text-white/10">
                Awwwards Nominated | 2026 Selection
            </div>
        </div>
    );
};

export default LandingCover;

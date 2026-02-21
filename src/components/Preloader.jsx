import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const Preloader = ({ onComplete }) => {
    const counterRef = useRef(null);
    const progressRef = useRef(null);
    const preloaderRef = useRef(null);
    const [percentage, setPercentage] = useState(0);

    useEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                gsap.to(preloaderRef.current, {
                    yPercent: -100,
                    duration: 1.2,
                    ease: "power4.inOut",
                    onComplete: onComplete
                });
            }
        });

        // Simulating loading progress
        const count = { val: 0 };
        gsap.to(count, {
            val: 100,
            duration: 2.5,
            ease: "power2.inOut",
            onUpdate: () => setPercentage(Math.floor(count.val))
        });

        tl.to(progressRef.current, {
            width: "100%",
            duration: 2.5,
            ease: "power2.inOut"
        });

        return () => tl.kill();
    }, [onComplete]);

    return (
        <div ref={preloaderRef} className="fixed inset-0 z-[1000] bg-black flex flex-col items-center justify-center p-10">
            <div className="w-full max-w-xl space-y-4">
                <div className="flex justify-between items-end">
                    <div className="flex flex-col gap-1">
                        <span className="text-ultra-thin opacity-30">Initializing Grid</span>
                        <span className="text-2xl font-black italic tracking-tighter">PROJECT F1</span>
                    </div>
                    <span ref={counterRef} className="text-5xl font-mono font-black italic text-white/90">
                        {percentage.toString().padStart(3, '0')}
                    </span>
                </div>
                <div className="w-full h-[1px] bg-white/5 relative">
                    <div ref={progressRef} className="absolute inset-0 bg-white w-0 shadow-[0_0_15px_white]" />
                </div>
            </div>

            <div className="absolute bottom-10 left-10 flex flex-col gap-2">
                <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-white/20">Awwwards Selection 2026</span>
                <div className="w-10 h-[1px] bg-white/20" />
            </div>
        </div>
    );
};

export default Preloader;

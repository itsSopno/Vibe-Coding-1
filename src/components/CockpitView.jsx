import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrambleText from './ScrambleText';

const CockpitView = () => {
    const wheelRef = useRef(null);

    useEffect(() => {
        const vibration = gsap.to(wheelRef.current, {
            rotation: 0.3,
            x: 0.5,
            y: 0.5,
            duration: 0.08,
            repeat: -1,
            yoyo: true,
            ease: "none"
        });
        return () => vibration.kill();
    }, []);

    return (
        <section className="relative w-full h-screen bg-black section-panel overflow-hidden flex flex-col items-center justify-center">
            {/* Background POV with high-end editorial blur */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1594739542713-39d2cbb54d00?auto=format&fit=crop&q=80&w=2000"
                    alt="F1 Cockpit POV"
                    className="w-full h-full object-cover brightness-50 contrast-125 scale-110 blur-[2px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
            </div>

            {/* Interactive Data Streams */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="data-stream-line left-[20%] top-[10%]" />
                <div className="data-stream-line left-[80%] top-[30%]" style={{ animationDelay: '1s' }} />
                <div className="data-stream-line left-[50%] top-[60%]" style={{ animationDelay: '2s' }} />
            </div>

            {/* Steering Wheel - Magnetic Item */}
            <div
                ref={wheelRef}
                className="absolute bottom-[-15%] left-1/2 -translate-x-1/2 w-[80%] md:w-[50%] z-20 pointer-events-none magnetic-item"
            >
                <div className="relative group">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[30%] bg-electric-blue/5 blur-[80px] rounded-full" />
                    <img
                        src="https://images.unsplash.com/photo-1541139434812-78d102029b53?auto=format&fit=crop&q=80&w=2000"
                        alt="Technical Detail"
                        className="w-full h-auto opacity-40 grayscale brightness-150 contrast-150 mix-blend-lighten"
                    />
                </div>
            </div>

            {/* Elite HUD Panels */}
            <div className="absolute left-10 md:left-32 top-1/2 -translate-y-1/2 flex flex-col gap-16 z-30">
                <div className="glass-panel p-10 border-l-2 border-electric-blue/30 backdrop-blur-2xl">
                    <span className="block text-ultra-thin text-electric-blue mb-4">Core Telemetry</span>
                    <h3 className="text-5xl font-black italic tracking-tighter leading-none mb-2">1,050°C</h3>
                    <span className="text-[8px] font-bold tracking-[0.5em] text-white/20 uppercase">Thermal Peak Detected</span>
                </div>

                <div className="glass-panel p-10 border-l-2 border-white/10 backdrop-blur-2xl">
                    <span className="block text-ultra-thin text-white/40 mb-4">Brake Map</span>
                    <h3 className="text-5xl font-black italic tracking-tighter leading-none mb-2">54.0%</h3>
                    <span className="text-[8px] font-bold tracking-[0.5em] text-white/20 uppercase">F/R Balance Active</span>
                </div>
            </div>

            <div className="absolute right-10 md:right-32 top-20 z-30 text-right">
                <span className="text-ultra-thin text-white/20 block mb-4">Chapter III</span>
                <h2 className="text-6xl md:text-[8rem] font-black italic tracking-tighter text-white leading-[0.8]">
                    <ScrambleText text="EXTREME" /> <br />
                    <span className="font-serif-italic text-electric-blue opacity-50 ml-[2vw]">Endurance_</span>
                </h2>
            </div>

            <div className="absolute bottom-20 right-32 z-30 flex flex-col items-end gap-6">
                <div className="glass-panel p-10 border-r-2 border-electric-blue/30 text-right">
                    <span className="block text-ultra-thin text-electric-blue mb-4">Delta Comparison</span>
                    <h3 className="text-5xl font-black italic tracking-tighter text-white/90 leading-none mb-2">-0.142s</h3>
                    <div className="w-12 h-[1px] bg-electric-blue mt-4 ml-auto" />
                </div>
            </div>
        </section>
    );
};

export default CockpitView;

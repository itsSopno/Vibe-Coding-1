import React, { useState } from 'react';
import ScrambleText from './ScrambleText';

const EngineeringHub = () => {
    const [activePart, setActivePart] = useState(null);

    const hotspots = [
        { id: 'engine', x: '55%', y: '45%', title: 'V6 Hybrid Power', details: 'A 1.6L technical masterpiece generating 1000+ HP with 50% thermal efficiency.' },
        { id: 'aero', x: '25%', y: '35%', title: 'Active Aero', details: 'Dynamic DRS system optimized for 340km/h stability and high-speed overtaking.' },
        { id: 'chassis', x: '75%', y: '65%', title: 'Carbon Tub', details: 'Monocoque structure engineered for 6G impact protection and torsional rigidity.' }
    ];

    return (
        <section className="relative w-full h-screen bg-black flex flex-col items-center justify-center section-panel px-10 overflow-hidden telemetry-grid">
            {/* Background Blueprint Schematic Elements */}
            <div className="absolute inset-0 z-0 opacity-10 flex items-center justify-center overflow-hidden">
                <svg width="100%" height="100%" viewBox="0 0 1000 600" className="blueprint-svg opacity-40">
                    <rect width="1000" height="600" fill="none" className="blueprint-line" />
                    <line x1="100" y1="0" x2="100" y2="600" className="blueprint-line" />
                    <line x1="900" y1="0" x2="900" y2="600" className="blueprint-line" />
                    <circle cx="500" cy="300" r="250" className="blueprint-line" fill="none" />
                    <path d="M100 300 Q 300 100 500 300 T 900 300" fill="none" stroke="rgba(255,255,255,0.05)" />
                </svg>
            </div>

            <div className="absolute top-20 left-20 z-20">
                <span className="text-ultra-thin text-electric-blue block mb-2">Technical Schematic</span>
                <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter text-white">
                    <ScrambleText text="MECHANICAL" /> <br />
                    <span className="font-serif-italic text-white/20 ml-[5vw]">Symphony_</span>
                </h2>
            </div>

            {/* Blueprint Frame */}
            <div className="relative w-full max-w-6xl aspect-video glass-panel rounded-sm border border-white/5 overflow-hidden z-10 p-20 flex items-center justify-center">
                <div className="absolute top-4 left-4 text-[8px] font-mono text-white/10 uppercase tracking-widest">
                    Project_F1 // Spec_v.2.06
                </div>

                <div className="relative w-full h-full">
                    {/* Visual Blueprint Centerpiece */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <img
                            src="https://images.unsplash.com/photo-1541139434812-78d102029b53?auto=format&fit=crop&q=80&w=2000"
                            alt="F1 Engineering"
                            className="w-[80%] h-auto opacity-30 grayscale contrast-150 brightness-50 mix-blend-screen"
                        />
                    </div>

                    {/* Hotspots with Magnetic Item class */}
                    {hotspots.map((spot) => (
                        <div
                            key={spot.id}
                            className="hotspot magnetic-item"
                            style={{ left: spot.x, top: spot.y }}
                            onClick={() => setActivePart(part => part === spot.id ? null : spot.id)}
                        >
                            {activePart === spot.id && (
                                <div className="absolute top-[-160px] left-1/2 -translate-x-1/2 w-64 glass-panel p-8 rounded-sm border border-white/20 z-50 animate-fade-in">
                                    <div className="flex flex-col gap-4">
                                        <h4 className="text-sm font-black italic text-electric-blue tracking-tighter uppercase">
                                            {spot.title}
                                        </h4>
                                        <p className="text-[10px] leading-relaxed text-white/40 font-medium">
                                            {spot.details}
                                        </p>
                                        <div className="w-10 h-[1px] bg-electric-blue" />
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-20 right-20 text-right z-20">
                <div className="flex flex-col items-end gap-2">
                    <span className="text-[10vw] font-black italic text-white/[0.03] leading-none text-outline">ENGINEERING</span>
                    <span className="text-[10px] font-bold tracking-[0.5em] text-white/10 uppercase">Advanced Propulsion Systems</span>
                </div>
            </div>
        </section>
    );
};

export default EngineeringHub;

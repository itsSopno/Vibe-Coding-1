import React, { useRef, useState } from 'react';

const races = [
    { id: 'monaco', title: 'Circuit de Monaco', year: '1929', video: 'https://assets.mixkit.co/videos/preview/mixkit-formula-one-car-racing-on-a-track-4033-large.mp4' },
    { id: 'silverstone', title: 'Silverstone Circuit', year: '1950', video: 'https://assets.mixkit.co/videos/preview/mixkit-pit-crew-working-on-a-racing-car-4034-large.mp4' },
    { id: 'monza', title: 'Autodromo di Monza', year: '1922', video: 'https://assets.mixkit.co/videos/preview/mixkit-racing-car-driving-on-a-track-at-sunset-4035-large.mp4' }
];

const RaceGallery = () => {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    return (
        <section className="relative w-full min-h-screen bg-black flex flex-col items-center justify-center py-40 overflow-hidden">
            <div className="w-full max-w-[90vw] grid grid-cols-12 mb-20">
                <div className="col-span-12 md:col-span-6">
                    <span className="text-ultra-thin text-electric-blue block mb-4">Gallery::Grid</span>
                    <h2 className="text-7xl md:text-[9rem] font-black italic tracking-tighter leading-[0.8] text-white">
                        THE GLOBAL <br />
                        <span className="font-serif-italic text-white/20">Chronicles_</span>
                    </h2>
                </div>
                <div className="col-span-12 md:col-span-4 md:col-start-9 self-end">
                    <p className="text-white/30 text-xs md:text-sm font-medium leading-relaxed uppercase tracking-[0.2em]">
                        Archiving 70+ years of high-speed heritage across the world's most demanding circuits.
                    </p>
                </div>
            </div>

            {/* Awwwards Vertical-Horizontal Mix Gallery */}
            <div className="w-full max-w-[90vw] grid grid-cols-12 gap-8 md:gap-16 items-start">
                {races.map((race, index) => (
                    <div
                        key={race.id}
                        className={`col-span-12 md:col-span-4 relative group cursor-pointer ${index === 1 ? 'md:mt-40' : index === 2 ? 'md:mt-[-10vh]' : ''}`}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                    >
                        <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-zinc-900 shadow-2xl">
                            <video
                                autoPlay={hoveredIndex === index}
                                loop
                                muted
                                playsInline
                                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${hoveredIndex === index ? 'opacity-100' : 'opacity-40'}`}
                            >
                                <source src={race.video} type="video/mp4" />
                            </video>

                            <div className="absolute inset-0 bg-black/20" />

                            {/* Year Indicator */}
                            <div className="absolute top-8 left-8 flex flex-col gap-1">
                                <span className="text-[10px] font-bold text-white/30 tracking-[0.4em] uppercase">Est.</span>
                                <span className="text-2xl font-black italic tracking-tighter text-white/90">{race.year}</span>
                            </div>

                            {/* Corner Tech Label */}
                            <div className="absolute bottom-8 right-8 writing-vertical rotate-180 text-[8px] font-bold tracking-[0.5em] text-white/20 uppercase whitespace-nowrap">
                                {race.id} // live_feed
                            </div>
                        </div>

                        <div className="mt-8 flex justify-between items-start">
                            <div className="flex flex-col">
                                <h4 className="text-xl font-black italic tracking-tighter text-white/90 group-hover:text-electric-blue transition-colors">{race.title}</h4>
                                <span className="text-[10px] font-bold tracking-[0.3em] text-white/20 uppercase mt-2">Active Telemetry Protocol</span>
                            </div>
                            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700">
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                    <path d="M1 11L11 1M11 1H1M11 1V11" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Magnetic Background Text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-black text-white/[0.01] italic select-none pointer-events-none">
                GRID_CHRONO
            </div>
        </section>
    );
};

export default RaceGallery;

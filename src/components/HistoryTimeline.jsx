import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrambleText from './ScrambleText';

const timelineData = [
    { year: "1950", title: "The Inaugural", serif: "Birth", img: "https://images.unsplash.com/photo-1594739542713-39d2cbb54d00?auto=format&fit=crop&q=80&w=1000", desc: "The official inception of the World Championship, beginning a legacy of speed." },
    { year: "1988", title: "Senna vs Prost", serif: "Rivalry", img: "https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&q=80&w=1000", desc: "The defining era of technical dominance and psychological warfare on the grid." },
    { year: "2024", title: "Carbon Neutral", serif: "Future", img: "https://images.unsplash.com/photo-1541139434812-78d102029b53?auto=format&fit=crop&q=80&w=1000", desc: "Redefining the boundaries of high-speed performance with sustainable propulsion." }
];

const HistoryTimeline = () => {
    return (
        <section className="relative w-full min-h-screen bg-black flex flex-col items-center py-40 section-panel overflow-hidden px-10">
            {/* Massive Heading Overlay */}
            <div className="absolute top-20 left-10 md:left-20 z-0 opacity-[0.03] select-none pointer-events-none">
                <h2 className="text-[25vw] font-black italic tracking-tighter leading-none">ARCHIVES</h2>
            </div>

            <div className="w-full max-w-7xl relative z-10 flex flex-col gap-40 md:gap-80">
                {timelineData.map((item, index) => (
                    <div key={item.year} className={`grid grid-cols-12 w-full items-center gap-10 md:gap-0 ${index % 2 === 0 ? '' : 'text-right'}`}>
                        {/* Image Container - Magnetic Item */}
                        <div className={`col-span-12 md:col-span-6 relative aspect-square md:aspect-video overflow-hidden group magnetic-item ${index % 2 === 0 ? 'order-1' : 'order-1 md:order-2 md:col-start-7'}`}>
                            <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-transparent transition-all duration-[1s]" />
                            <img
                                src={item.img}
                                alt={item.title}
                                className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[2s] ease-out grayscale group-hover:grayscale-0"
                            />
                            {/* Year Indicator Overlay */}
                            <div className={`absolute bottom-10 z-20 ${index % 2 === 0 ? 'right-10' : 'left-10'}`}>
                                <span className="text-8xl md:text-[12rem] font-black italic tracking-tighter text-white opacity-20">{item.year}</span>
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className={`col-span-12 md:col-span-5 z-20 flex flex-col gap-6 ${index % 2 === 0 ? 'order-2 md:ml-[-5vw]' : 'order-2 md:order-1 md:mr-[-5vw] items-end'}`}>
                            <span className="text-ultra-thin text-electric-blue">
                                <ScrambleText text={`PHASE_${index + 1}`} delay={index * 0.5} />
                            </span>
                            <h3 className="text-6xl md:text-8xl font-black italic tracking-tighter leading-[0.85] text-white">
                                {item.title} <br />
                                <span className="font-serif-italic text-white/30 block mt-2">{item.serif}</span>
                            </h3>
                            <p className={`text-white/40 text-sm md:text-base font-medium leading-relaxed max-w-sm ${index % 2 === 0 ? '' : 'text-right ml-auto'}`}>
                                {item.desc}
                            </p>

                            <div className={`flex items-center gap-4 group cursor-pointer mt-4 ${index % 2 === 0 ? '' : 'flex-row-reverse'}`}>
                                <div className="w-12 h-[1px] bg-white/20 group-hover:w-24 group-hover:bg-electric-blue transition-all duration-700" />
                                <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-white/20 group-hover:text-white transition-colors">Read Archive</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom Section Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-10">
                <div className="w-0.5 h-20 bg-gradient-to-b from-white to-transparent" />
            </div>
        </section>
    );
};

export default HistoryTimeline;

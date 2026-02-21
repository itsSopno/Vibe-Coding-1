import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const chapters = [
    {
        id: "pitstop",
        title: "Mechanical",
        serifTitle: "Precision",
        tag: "Efficiency at Limit",
        video: "https://assets.mixkit.co/videos/preview/mixkit-pit-crew-working-on-a-racing-car-4034-large.mp4",
        desc: "2 seconds of choreographed chaos. Every movement is calculated with medical precision."
    },
    {
        id: "onboard",
        title: "Human",
        serifTitle: "Endurance",
        tag: "The Cockpit View",
        video: "https://assets.mixkit.co/videos/preview/mixkit-formula-one-car-racing-on-a-track-4033-large.mp4",
        desc: "A battle against physics. 6G sustained through every curve, testing the boundaries of human will."
    },
    {
        id: "victory",
        title: "Eternal",
        serifTitle: "Velocity",
        tag: "Emotional Peak",
        video: "https://assets.mixkit.co/videos/preview/mixkit-racing-car-driving-on-a-track-at-sunset-4035-large.mp4",
        desc: "The silhouette of speed against the fading light, capturing a moment of timeless glory."
    }
];

const ChapterSection = () => {
    return (
        <div className="flex flex-col w-full">
            {chapters.map((chapter, index) => (
                <div
                    key={chapter.id}
                    className="relative w-full h-screen overflow-hidden section-panel bg-black flex items-center justify-center"
                >
                    {/* Background Content Grid */}
                    <div className="grid grid-cols-12 w-full h-full max-w-[90vw]">
                        {/* Asymmetric Image/Video Container */}
                        <div className={`col-span-12 md:col-span-7 h-[70vh] self-center relative overflow-hidden group magnetic-item ${index % 2 === 0 ? 'order-1 md:order-1' : 'order-1 md:order-2 md:col-start-6'}`}>
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover opacity-60 scale-110 group-hover:scale-100 transition-transform duration-[2s] ease-out"
                            >
                                <source src={chapter.video} type="video/mp4" />
                            </video>
                            <div className="absolute inset-0 bg-black/20" />
                        </div>

                        {/* Text Content Overlay */}
                        <div className={`col-span-12 md:col-span-5 self-center z-10 p-10 flex flex-col gap-6 ${index % 2 === 0 ? 'order-2 md:order-2 md:ml-[-10vw]' : 'order-2 md:order-1 md:mr-[-10vw] text-right items-end'}`}>
                            <span className="text-ultra-thin text-electric-blue">{chapter.tag}</span>
                            <h2 className="text-6xl md:text-[7rem] font-black italic tracking-tighter leading-[0.85] text-white">
                                {chapter.title} <br />
                                <span className="font-serif-italic text-white/40 block mt-2">{chapter.serifTitle}</span>
                            </h2>
                            <p className="text-white/40 text-sm md:text-base font-medium leading-relaxed max-w-sm">
                                {chapter.desc}
                            </p>

                            <div className="flex items-center gap-4 group cursor-pointer mt-4 magnetic-item">
                                <div className="w-8 h-[1px] bg-white/20 group-hover:w-16 transition-all duration-700" />
                                <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/30 group-hover:text-white transition-colors">Explore Chapter</span>
                            </div>
                        </div>
                    </div>

                    {/* Subtle Numbering */}
                    <div className={`absolute bottom-20 text-[12vw] font-black text-white/[0.02] tracking-tighter italic select-none pointer-events-none ${index % 2 === 0 ? 'right-20' : 'left-20'}`}>
                        0{index + 1}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ChapterSection;

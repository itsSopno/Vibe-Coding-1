import React from 'react';

const Footer = () => {
    return (
        <section className="relative w-full h-screen bg-black flex flex-col items-center justify-center px-10 overflow-hidden">
            {/* Massive Heading Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center opacity-[0.02] select-none pointer-events-none">
                <h2 className="text-[35vw] font-black italic tracking-tighter leading-none text-white font-serif-italic">END</h2>
            </div>

            <div className="relative z-10 w-full max-w-7xl flex flex-col items-center gap-16 text-center">
                <div className="space-y-4">
                    <span className="text-ultra-thin text-electric-blue block">The Final Sequence</span>
                    <h2 className="text-7xl md:text-[10rem] font-black italic tracking-tighter leading-[0.8]">
                        LIMITLESS <br />
                        <span className="font-serif-italic text-white/20">Potential_</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 w-full gap-12 border-t border-b border-white/5 py-12 mt-8">
                    <div className="flex flex-col gap-2">
                        <span className="text-ultra-thin text-white/20">Location</span>
                        <span className="text-sm font-bold tracking-widest text-white/60">London / Silverstone</span>
                    </div>
                    <div className="flex flex-col gap-2">
                        <span className="text-ultra-thin text-white/20">Contact</span>
                        <span className="text-sm font-bold tracking-widest text-white/60">info@projectf1.com</span>
                    </div>
                    <div className="flex flex-col gap-2">
                        <span className="text-ultra-thin text-white/20">Est.</span>
                        <span className="text-sm font-bold tracking-widest text-white/60">© 2026 Selection</span>
                    </div>
                </div>

                <div className="flex-col md:flex-row flex items-center justify-between w-full border-t border-white/5 pt-12 gap-8">
                    <div className="flex flex-col items-start gap-2">
                        <div className="flex items-end gap-2 text-3xl font-black italic tracking-tighter">
                            <span>PROJECT</span>
                            <span className="text-electric-blue">F1</span>
                        </div>
                    </div>

                    <div className="flex gap-12">
                        {['Behance', 'Dribbble', 'Awwwards'].map((award) => (
                            <a key={award} href="#" className="text-[10px] font-bold tracking-[0.4em] text-white/20 hover:text-white transition-colors uppercase">
                                {award}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Custom Grain Overlay for Footer Depth */}
            <div className="absolute inset-0 bg-grain pointer-events-none opacity-5" />
        </section>
    );
};

export default Footer;

import React, { useState, useEffect } from 'react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
            const winScroll = document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            setScrollProgress(height > 0 ? (winScroll / height) * 100 : 0);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 w-full z-[800] px-8 md:px-16 py-10 flex flex-col gap-4 transition-all duration-1000 ${scrolled ? 'py-6 bg-black/60 backdrop-blur-3xl' : 'bg-transparent'}`}>
            <div className="flex justify-between items-center w-full">
                <div className="flex items-end gap-1.5 group cursor-pointer">
                    <span className="text-xl font-black italic tracking-tighter leading-none">PROJECT</span>
                    <span className="text-xl font-serif-italic text-electric-blue leading-none">F1</span>
                </div>

                <div className="hidden md:flex gap-16 items-center">
                    {['Chapters', 'History', 'Engineering', 'Cockpit', 'Gallery', 'Finish'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-[9px] font-bold tracking-[0.4em] uppercase text-white/30 hover:text-white transition-colors relative group"
                        >
                            {item}
                            <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-white transition-all duration-700 group-hover:w-full" />
                        </a>
                    ))}
                </div>

                <div className="flex items-center gap-8">
                    <span className="text-[10px] font-mono text-white/20 tracking-widest hidden lg:block">_LAT: 51.5074° N</span>
                    <button className="flex flex-col gap-1.5 cursor-pointer group">
                        <div className="w-6 h-[1.5px] bg-white rounded-full translate-x-1 group-hover:translate-x-0 transition-transform duration-700" />
                        <div className="w-4 h-[1.5px] bg-white/40 rounded-full translate-x-2 group-hover:translate-x-0 transition-transform duration-700" />
                    </button>
                </div>
            </div>

            {/* Tachometer Minimalist Indicator */}
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/5 overflow-hidden">
                <div
                    className="h-full bg-white transition-all duration-[1s] ease-out shadow-[0_0_10px_white]"
                    style={{ width: `${scrollProgress}%` }}
                />
            </div>
        </nav>
    );
};

export default Navbar;

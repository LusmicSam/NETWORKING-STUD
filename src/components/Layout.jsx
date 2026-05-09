import React, { useState, useEffect } from 'react';
import { Cpu, ChevronRight, ChevronLeft } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const Layout = ({ children, activeModuleId, setActiveModuleId, modules }) => {
    // Force Dark Mode
    useEffect(() => {
        document.documentElement.classList.add('dark');
    }, []);

    const currentIndex = modules.findIndex(m => m.id === activeModuleId);
    const prevModule = modules[currentIndex - 1];
    const nextModule = modules[currentIndex + 1];

    return (
        <div className="min-h-screen font-sans bg-slate-900 text-slate-200 selection:bg-cyan-500 selection:text-white">

            {/* --- HEADER --- */}
            <header className="sticky top-0 z-50 border-b backdrop-blur-md px-6 py-4 flex justify-between items-center bg-slate-900/80 border-slate-700">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-cyan-600 text-white">
                        <Cpu size={24} />
                    </div>
                    <div>
                        <h1 className="font-bold text-xl tracking-tight hidden sm:block">
                            NET<span className="text-cyan-500">RUNNER</span>
                        </h1>
                    </div>
                </div>

                {/* Progress Bar (Visual) */}
                <div className="hidden md:flex flex-1 mx-12 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-cyan-500 transition-all duration-500 ease-out"
                        style={{ width: `${((currentIndex + 1) / modules.length) * 100}%` }}
                    />
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold px-3 py-1 bg-slate-800 rounded-full text-slate-400">
                        {currentIndex + 1} / {modules.length}
                    </span>
                </div>
            </header>

            {/* --- MAIN CONTENT AREA --- */}
            <main className="max-w-5xl mx-auto p-4 sm:p-8 min-h-[80vh]">
                {children}
            </main>

            {/* --- FOOTER NAVIGATION --- */}
            <footer className="fixed bottom-0 left-0 right-0 border-t p-4 backdrop-blur-md bg-slate-900/90 border-slate-700">
                <div className="max-w-5xl mx-auto flex justify-between items-center">

                    {prevModule ? (
                        <button
                            onClick={() => { setActiveModuleId(prevModule.id); window.scrollTo(0, 0); }}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors hover:bg-slate-800 text-slate-300"
                        >
                            <ChevronLeft size={16} />
                            <div className="text-left hidden sm:block">
                                <div className="text-[10px] uppercase opacity-60">Previous</div>
                                <div className="text-sm font-bold">{prevModule.title}</div>
                            </div>
                        </button>
                    ) : (
                        <div /> /* Spacer */
                    )}

                    {nextModule ? (
                        <button
                            onClick={() => { setActiveModuleId(nextModule.id); window.scrollTo(0, 0); }}
                            className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg hover:shadow-cyan-500/25"
                        >
                            <div className="text-right hidden sm:block">
                                <div className="text-[10px] uppercase opacity-80">Next Lesson</div>
                                <div className="text-sm">{nextModule.title}</div>
                            </div>
                            <span className="sm:hidden">Next</span>
                            <ChevronRight size={18} />
                        </button>
                    ) : (
                        <div className="px-4 py-2 text-slate-500 font-medium">Course Complete</div>
                    )}

                </div>
            </footer>

            {/* Spacer for fixed footer */}
            <div className="h-24"></div>
        </div>
    );
};

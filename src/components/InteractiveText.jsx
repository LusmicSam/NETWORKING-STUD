import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { GLOSSARY } from '../data/glossary';
import { Info } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const InteractiveText = ({ content }) => {
    const [activeTerm, setActiveTerm] = useState(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    // Function to parse text and wrap glossary terms
    const parseContent = (text) => {
        if (!text) return null;

        // Split by spaces but preserve punctuation
        const words = text.split(/(\s+)/);

        return words.map((word, index) => {
            // Clean word for matching (remove punctuation)
            const cleanWord = word.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
            const glossaryTerm = Object.keys(GLOSSARY).find(term =>
                term.toLowerCase() === cleanWord.toLowerCase() ||
                (term.endsWith('s') && term.slice(0, -1).toLowerCase() === cleanWord.toLowerCase()) // simplistic plural check
            );

            if (glossaryTerm) {
                return (
                    <span
                        key={index}
                        className="text-cyan-400 font-bold cursor-help border-b border-cyan-500/30 hover:bg-cyan-900/30 transition-colors relative inline-block"
                        onClick={(e) => {
                            e.stopPropagation();
                            const rect = e.target.getBoundingClientRect();
                            setPosition({ x: rect.left, y: rect.bottom + window.scrollY + 10 });
                            setActiveTerm(activeTerm === glossaryTerm ? null : glossaryTerm);
                        }}
                    >
                        {word}
                    </span>
                );
            }
            return <span key={index}>{word}</span>;
        });
    };

    return (
        <div className="relative text-slate-300 leading-relaxed text-lg" onClick={() => setActiveTerm(null)}>
            {parseContent(content)}

            {/* Popover Definition via Portal */}
            {activeTerm && createPortal(
                <div
                    className="fixed z-[100] w-72 p-4 bg-slate-900 border border-cyan-500/50 rounded-xl shadow-2xl animate-in fade-in zoom-in-95 duration-200 backdrop-blur-md"
                    style={{
                        left: Math.min(position.x, window.innerWidth - 300),
                        top: position.y - window.scrollY
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="flex items-center gap-2 mb-2 text-cyan-400 font-bold uppercase text-xs tracking-wider">
                        <Info size={14} /> Definition
                    </div>
                    <h4 className="font-bold text-white mb-2 text-lg">{activeTerm}</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">{GLOSSARY[activeTerm]}</p>
                    <button
                        onClick={() => setActiveTerm(null)}
                        className="absolute top-2 right-2 text-slate-500 hover:text-white p-1"
                    >
                        ✕
                    </button>
                </div>,
                document.body
            )}
        </div>
    );
};

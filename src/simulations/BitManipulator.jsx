import React, { useState } from 'react';
import { Terminal } from 'lucide-react';

export const BitManipulator = ({ godMode }) => {
    const [bits, setBits] = useState([0, 1, 0, 0, 0, 0, 0, 1]);

    const toggleBit = (index) => {
        const newBits = [...bits];
        newBits[index] = newBits[index] === 0 ? 1 : 0;
        setBits(newBits);
    };

    const decimalValue = parseInt(bits.join(''), 2);
    const hexValue = decimalValue.toString(16).toUpperCase().padStart(2, '0');
    const charValue = decimalValue >= 32 && decimalValue <= 126 ? String.fromCharCode(decimalValue) : '.';

    return (
        <div className="p-6 bg-slate-900 rounded-xl border border-slate-700 shadow-inner">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-cyan-400 font-mono text-lg flex items-center gap-2">
                    <Terminal size={18} /> 8-BIT REGISTER
                </h3>
                {godMode && <span className="text-xs text-yellow-500 font-mono animate-pulse">Running as root...</span>}
            </div>

            <div className="flex justify-center gap-2 mb-8">
                {bits.map((bit, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                        <span className="text-slate-500 text-xs font-mono">2<sup>{7 - i}</sup></span>
                        <button
                            onClick={() => toggleBit(i)}
                            className={`w-8 h-12 sm:w-10 sm:h-14 rounded-md font-bold text-xl transition-all duration-200 border-b-4 active:border-b-0 active:translate-y-1 ${bit === 1
                                    ? 'bg-cyan-500 border-cyan-700 text-white shadow-[0_0_15px_rgba(6,182,212,0.6)]'
                                    : 'bg-slate-800 border-slate-950 text-slate-500'
                                }`}
                        >
                            {bit}
                        </button>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-800 p-4 rounded border border-slate-700">
                    <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">Decimal</div>
                    <div className="text-3xl font-mono text-white">{decimalValue}</div>
                </div>
                <div className="bg-slate-800 p-4 rounded border border-slate-700">
                    <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">Hexadecimal</div>
                    <div className="text-3xl font-mono text-pink-400">0x{hexValue}</div>
                </div>
                <div className="bg-slate-800 p-4 rounded border border-slate-700">
                    <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">ASCII</div>
                    <div className="text-3xl font-mono text-yellow-400">'{charValue}'</div>
                </div>
            </div>
        </div>
    );
};

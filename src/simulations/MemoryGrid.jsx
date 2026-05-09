import React, { useState } from 'react';
import { Database, RotateCcw } from 'lucide-react';

export const MemoryGrid = ({ godMode }) => {
    const [memory, setMemory] = useState(Array(16).fill('00'));
    const [selectedAddr, setSelectedAddr] = useState(null);

    const randomize = () => {
        const newMem = memory.map(() => Math.floor(Math.random() * 255).toString(16).toUpperCase().padStart(2, '0'));
        setMemory(newMem);
    }

    return (
        <div className="p-6 bg-slate-900 rounded-xl border border-slate-700">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-blue-400 font-mono text-lg flex items-center gap-2">
                    <Database size={18} /> RAM (16 BYTES)
                </h3>
                <button onClick={randomize} className="text-xs bg-slate-700 px-2 py-1 rounded hover:bg-slate-600 text-white flex items-center gap-1">
                    <RotateCcw size={12} /> {godMode ? 'FLUSH MEMORY' : 'Reset'}
                </button>
            </div>

            <div className="grid grid-cols-4 gap-2 font-mono">
                {memory.map((val, idx) => (
                    <div
                        key={idx}
                        onMouseEnter={() => setSelectedAddr(idx)}
                        className={`p-3 text-center border rounded cursor-crosshair transition-all ${selectedAddr === idx ? 'bg-blue-600 border-blue-400 text-white scale-110 z-10' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
                    >
                        {val}
                    </div>
                ))}
            </div>

            <div className="mt-4 h-16 bg-slate-950 rounded p-3 font-mono text-xs text-slate-400 flex flex-col justify-center">
                {selectedAddr !== null ? (
                    <>
                        <div className="text-blue-400">ADDRESS: 0x{selectedAddr.toString(16).toUpperCase().padStart(2, '0')}</div>
                        <div>VALUE: 0x{memory[selectedAddr]} (Decimal: {parseInt(memory[selectedAddr], 16)})</div>
                    </>
                ) : (
                    <span className="text-slate-600">HOVER TO INSPECT</span>
                )}
            </div>
        </div>
    )
}

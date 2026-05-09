import React, { useState } from 'react';
import { Zap } from 'lucide-react';

export const LogicPlayground = ({ godMode }) => {
    const [inputA, setInputA] = useState(0);
    const [inputB, setInputB] = useState(0);
    const [gateType, setGateType] = useState('AND');

    const calculateOutput = () => {
        switch (gateType) {
            case 'AND': return inputA && inputB;
            case 'OR': return inputA || inputB;
            case 'XOR': return inputA ^ inputB;
            case 'NAND': return !(inputA && inputB) ? 1 : 0;
            default: return 0;
        }
    };

    const output = calculateOutput();

    return (
        <div className="p-6 bg-slate-900 rounded-xl border border-slate-700">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-purple-400 font-mono text-lg flex items-center gap-2">
                    <Zap size={18} /> LOGIC GATES
                </h3>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex flex-col gap-4">
                    <button
                        onClick={() => setInputA(inputA ? 0 : 1)}
                        className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold border-4 transition-all ${inputA ? 'border-green-500 bg-green-500/20 text-green-400' : 'border-slate-700 text-slate-600'}`}
                    >
                        {inputA}
                    </button>
                    <button
                        onClick={() => setInputB(inputB ? 0 : 1)}
                        className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold border-4 transition-all ${inputB ? 'border-green-500 bg-green-500/20 text-green-400' : 'border-slate-700 text-slate-600'}`}
                    >
                        {inputB}
                    </button>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <div className="flex gap-2 bg-slate-800 p-2 rounded-lg">
                        {['AND', 'OR', 'XOR', 'NAND'].map(g => (
                            <button
                                key={g}
                                onClick={() => setGateType(g)}
                                className={`px-3 py-1 rounded text-xs font-bold transition-colors ${gateType === g ? 'bg-purple-600 text-white' : 'bg-slate-700 text-slate-400'}`}
                            >
                                {g}
                            </button>
                        ))}
                    </div>

                    <div className="w-32 h-32 bg-slate-800 rounded-lg border-2 border-purple-500/50 flex items-center justify-center relative mt-4">
                        <div className={`absolute left-0 top-8 w-8 h-1 ${inputA ? 'bg-green-500' : 'bg-slate-700'}`}></div>
                        <div className={`absolute left-0 bottom-8 w-8 h-1 ${inputB ? 'bg-green-500' : 'bg-slate-700'}`}></div>
                        <div className="bg-purple-600 w-16 h-16 rounded flex items-center justify-center text-white font-bold z-10 shadow-[0_0_15px_rgba(147,51,234,0.5)]">
                            {gateType}
                        </div>
                        <div className={`absolute right-0 top-1/2 -translate-y-1/2 w-8 h-1 ${output ? 'bg-green-500' : 'bg-slate-700'}`}></div>
                    </div>
                </div>

                <div className={`w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold border-4 transition-all ${output ? 'border-green-400 bg-green-500 text-white shadow-[0_0_30px_rgba(74,222,128,0.8)]' : 'border-slate-800 bg-slate-900 text-slate-700'}`}>
                    {output}
                </div>
            </div>
        </div>
    );
};

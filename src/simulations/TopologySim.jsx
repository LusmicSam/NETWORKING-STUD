import React, { useState } from 'react';
import { Network, Share2, Circle, Box, Workflow } from 'lucide-react';

export const TopologySim = () => {
    const [type, setType] = useState('STAR');

    const renderVisual = () => {
        switch (type) {
            case 'STAR':
                return (
                    <div className="relative w-full h-full flex items-center justify-center">
                        {/* Central Hub */}
                        <div className="z-20 w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_20px_blue] animate-pulse">
                            <Share2 className="text-white" size={32} />
                        </div>

                        {/* Nodes (Manual Absolute Grid for Stability) */}
                        {/* Top */}
                        <Node x="50%" y="15%" label="1" />
                        <Wire x1="50%" y1="25%" x2="50%" y2="45%" />

                        {/* Top Right */}
                        <Node x="80%" y="40%" label="2" />
                        <Wire x1="75%" y1="45%" x2="55%" y2="50%" />

                        {/* Bottom Right */}
                        <Node x="70%" y="80%" label="3" />
                        <Wire x1="65%" y1="75%" x2="52%" y2="55%" />

                        {/* Bottom Left */}
                        <Node x="30%" y="80%" label="4" />
                        <Wire x1="35%" y1="75%" x2="48%" y2="55%" />

                        {/* Top Left */}
                        <Node x="20%" y="40%" label="5" />
                        <Wire x1="25%" y1="45%" x2="45%" y2="50%" />
                    </div>
                );

            case 'BUS':
                return (
                    <div className="relative w-full h-full flex flex-col items-center justify-center">
                        {/* Backbone Cable */}
                        <div className="w-[90%] h-4 bg-yellow-600 rounded-full shadow-[0_0_15px_orange] relative mb-12">
                            {/* Terminators */}
                            <div className="absolute -left-2 top-0 w-4 h-4 bg-red-500 rounded-full" />
                            <div className="absolute -right-2 top-0 w-4 h-4 bg-red-500 rounded-full" />
                        </div>

                        {/* Drop Lines & Nodes */}
                        <div className="flex justify-between w-[80%] -mt-10">
                            {[1, 2, 3, 4, 5].map(n => (
                                <div key={n} className="flex flex-col items-center relative group">
                                    {/* Drop Line */}
                                    <div className="w-1 h-12 bg-slate-500 group-hover:bg-yellow-400 transition-colors"></div>
                                    {/* Node */}
                                    <div className="w-12 h-12 bg-slate-800 border-2 border-slate-600 rounded-lg flex items-center justify-center z-10 shadow-lg group-hover:border-yellow-400 transition-colors">
                                        <span className="text-xs font-bold text-slate-400 group-hover:text-yellow-400">{n}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );

            case 'RING':
                return (
                    <div className="relative w-full h-full flex items-center justify-center">
                        {/* Ring Path */}
                        <div className="w-64 h-64 rounded-full border-4 border-emerald-600/50 absolute animate-spin-slow" style={{ animationDuration: '20s' }}></div>

                        {/* Nodes positioned in circle */}
                        <Node x="50%" y="15%" label="1" />
                        <Node x="85%" y="40%" label="2" />
                        <Node x="75%" y="80%" label="3" />
                        <Node x="25%" y="80%" label="4" />
                        <Node x="15%" y="40%" label="5" />

                        {/* Static connecting lines (Visual only) */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                            <circle cx="50%" cy="50%" r="35%" stroke="#10b981" strokeWidth="2" fill="none" />
                        </svg>
                    </div>
                );

            case 'MESH':
                return (
                    <div className="relative w-full h-full">
                        {/* Complex Web of Connections */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                            <line x1="50%" y1="15%" x2="20%" y2="80%" stroke="#a855f7" strokeWidth="1" />
                            <line x1="50%" y1="15%" x2="80%" y2="80%" stroke="#a855f7" strokeWidth="1" />
                            <line x1="20%" y1="40%" x2="80%" y2="40%" stroke="#a855f7" strokeWidth="1" />
                            <line x1="20%" y1="40%" x2="80%" y2="80%" stroke="#a855f7" strokeWidth="1" />
                            <line x1="80%" y1="40%" x2="20%" y2="80%" stroke="#a855f7" strokeWidth="1" />
                            {/* Pentagon outline */}
                            <polygon points="250,60 400,160 350,330 150,330 100,160" stroke="#a855f7" strokeWidth="2" fill="none" transform="scale(0.8) translate(60, 20)" />
                        </svg>

                        <Node x="50%" y="15%" label="1" />
                        <Node x="80%" y="40%" label="2" />
                        <Node x="80%" y="80%" label="3" />
                        <Node x="20%" y="80%" label="4" />
                        <Node x="20%" y="40%" label="5" />
                    </div>
                );

            default: return null;
        }
    };

    return (
        <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl transition-colors duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                    <Workflow className="text-purple-600 dark:text-purple-500" size={24} />
                    {type} TOPOLOGY
                </h3>

                <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                    {['STAR', 'BUS', 'RING', 'MESH'].map(t => (
                        <button
                            key={t}
                            onClick={() => setType(t)}
                            className={`px-3 py-1 rounded font-bold text-xs transition-all ${type === t ? 'bg-purple-600 text-white shadow' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            <div className="relative h-80 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors duration-500">
                {renderVisual()}
            </div>

            <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-transparent">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                    {type === 'STAR' && "Star: All devices connect to a central Hub/Switch. If one cable fails, only that device is affected. Dependency on the central hub is the main weakness."}
                    {type === 'BUS' && "Bus: A single central cable (backbone) connects all devices. Easy to install but difficult to troubleshoot. A break in the main cable takes down the whole network."}
                    {type === 'RING' && "Ring: Data travels in a circle. Equal access for all computers. A break in the cable can disrupt the entire network (unless dual-ring)."}
                    {type === 'MESH' && "Mesh: Highest reliability. Devices are interconnected. If one path fails, another is available. Very expensive due to cabling."}
                </p>
            </div>
        </div>
    );
};

// Helper Components
const Node = ({ x, y, label }) => (
    <div
        className="absolute w-12 h-12 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-full flex items-center justify-center z-10 shadow-lg transition-colors duration-500"
        style={{ left: x, top: y, transform: 'translate(-50%, -50%)' }}
    >
        <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{label}</span>
    </div>
);

const Wire = ({ x1, y1, x2, y2 }) => (
    <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="2" className="text-slate-300 dark:text-slate-700" />
    </svg>
);

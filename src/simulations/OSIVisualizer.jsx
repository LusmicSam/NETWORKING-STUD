import React, { useState } from 'react';
import { Layers, Activity } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const OSIVisualizer = ({ godMode }) => {
    const [model, setModel] = useState('OSI'); // 'OSI' or 'TCP/IP'
    const [activeLayer, setActiveLayer] = useState(null);

    const osiLayers = [
        { num: 7, name: 'Application', pdu: 'Data', protocols: 'HTTP, DNS, SMTP', color: 'bg-purple-500', desc: 'Network process to application' },
        { num: 6, name: 'Presentation', pdu: 'Data', protocols: 'SSL, JPEG, ASCII', color: 'bg-purple-600', desc: 'Data representation & encryption' },
        { num: 5, name: 'Session', pdu: 'Data', protocols: 'RPC, NetBIOS', color: 'bg-purple-700', desc: 'Interhost communication' },
        { num: 4, name: 'Transport', pdu: 'Segment', protocols: 'TCP, UDP', color: 'bg-blue-500', desc: 'End-to-end connections & reliability' },
        { num: 3, name: 'Network', pdu: 'Packet', protocols: 'IP, ICMP', color: 'bg-blue-600', desc: 'Path determination & logical addressing (IP)' },
        { num: 2, name: 'Data Link', pdu: 'Frame', protocols: 'Ethernet, MAC', color: 'bg-green-600', desc: 'Physical addressing (MAC) & switching' },
        { num: 1, name: 'Physical', pdu: 'Bit', protocols: 'Cables, Hubs', color: 'bg-green-700', desc: 'Media, signal, and binary transmission' },
    ];

    // TCP/IP Model (4 Layers) - Mapping from OSI
    const tcpLayers = [
        { num: 4, name: 'Application', pdu: 'Data', protocols: 'HTTP, DNS, SMTP, SSL', color: 'bg-purple-600', desc: 'Combines OSI App, Presentation, and Session layers.', map: [7, 6, 5] },
        { num: 3, name: 'Transport', pdu: 'Segment', protocols: 'TCP, UDP', color: 'bg-blue-500', desc: 'Same as OSI Transport layer.', map: [4] },
        { num: 2, name: 'Internet', pdu: 'Packet', protocols: 'IP, ICMP', color: 'bg-blue-600', desc: 'Corresponds to OSI Network layer.', map: [3] },
        { num: 1, name: 'Network Access', pdu: 'Frame/Bit', protocols: 'Ethernet, WiFi', color: 'bg-green-700', desc: 'Combines OSI Data Link and Physical layers.', map: [2, 1] },
    ];

    const currentLayers = model === 'OSI' ? osiLayers : tcpLayers;

    return (
        <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 grid grid-cols-1 md:grid-cols-2 gap-8 shadow-xl transition-colors duration-500">

            {/* The Stack */}
            <div>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-pink-600 dark:text-pink-400 font-mono text-lg flex items-center gap-2">
                        <Layers size={18} /> {model} MODEL
                    </h3>

                    {/* Model Toggle */}
                    <div className="flex bg-slate-100 dark:bg-slate-800 rounded p-1">
                        <button
                            onClick={() => { setModel('OSI'); setActiveLayer(null); }}
                            className={cn("px-2 py-1 text-[10px] font-bold rounded transition-all", model === 'OSI' ? "bg-pink-500 text-white" : "text-slate-500 hover:text-slate-700 dark:text-slate-400")}
                        >
                            OSI
                        </button>
                        <button
                            onClick={() => { setModel('TCP/IP'); setActiveLayer(null); }}
                            className={cn("px-2 py-1 text-[10px] font-bold rounded transition-all", model === 'TCP/IP' ? "bg-blue-500 text-white" : "text-slate-500 hover:text-slate-700 dark:text-slate-400")}
                        >
                            TCP/IP
                        </button>
                    </div>
                </div>

                <div className="flex flex-col gap-1">
                    {currentLayers.map(l => (
                        <button
                            key={l.num}
                            onMouseEnter={() => setActiveLayer(l)}
                            className={cn(
                                "flex items-center justify-between p-3 rounded text-sm font-bold transition-all border border-transparent",
                                activeLayer?.num === l.num
                                    ? `${l.color} text-white scale-105 shadow-lg border-white/20`
                                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <span className="opacity-50 text-xs font-mono">{l.num}.</span>
                                <span className="sm:hidden md:inline">{l.name}</span>
                                <span className="hidden sm:inline md:hidden">{l.name.substring(0, 3)}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-mono opacity-80 px-1 bg-black/20 rounded text-black/50 dark:text-white/90">{l.pdu}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* The Detail View */}
            <div className="bg-slate-50 dark:bg-slate-950 rounded-lg p-6 border border-slate-200 dark:border-slate-800 flex flex-col justify-center relative min-h-[300px] transition-colors duration-500">
                {activeLayer ? (
                    <div className="animate-in fade-in slide-in-from-left-4 duration-300">
                        <div className={`absolute top-0 left-0 bottom-0 w-1 rounded-l-lg ${activeLayer.color}`}></div>
                        <h4 className="text-2xl font-bold text-slate-800 dark:text-white mb-1">{activeLayer.name} Layer</h4>
                        <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{activeLayer.desc}</p>

                        <div className="text-xs font-mono text-slate-500 mb-6 uppercase tracking-widest bg-slate-200 dark:bg-slate-900 inline-block px-2 py-1 rounded">
                            PDU: <span className="text-slate-800 dark:text-white font-bold">{activeLayer.pdu}</span>
                        </div>

                        {/* Visual Mapping for TCP/IP */}
                        {model === 'TCP/IP' && (
                            <div className="mb-4 text-xs font-mono text-slate-500">
                                Corresponds to OSI Layers: <span className="text-slate-800 dark:text-slate-300 font-bold">{activeLayer.map.join(', ')}</span>
                            </div>
                        )}

                        <div className="space-y-4">
                            <div className="bg-white dark:bg-slate-900 p-3 rounded border border-slate-200 dark:border-slate-800 shadow-sm">
                                <div className="text-[10px] text-slate-500 uppercase mb-1">Common Protocols</div>
                                <div className="text-sm font-mono text-cyan-600 dark:text-cyan-400">{activeLayer.protocols}</div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="text-center text-slate-500 dark:text-slate-600">
                        <Activity size={48} className="mx-auto mb-4 opacity-20" />
                        <p>Hover over a layer to inspect its anatomy.</p>
                        {model === 'TCP/IP' && <p className="text-xs mt-2 text-blue-500">Notice how multiple OSI layers are combined.</p>}
                    </div>
                )}
            </div>
        </div>
    );
}

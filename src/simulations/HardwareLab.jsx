import React, { useState } from 'react';
import { Server, Grid, Monitor, ArrowRight, Router as RouterIcon } from 'lucide-react';

export const HardwareLab = () => {
    const [mode, setMode] = useState('HUB'); // HUB, SWITCH, ROUTER
    const [activePacket, setActivePacket] = useState(null);

    // Node Positions
    const center = { x: 50, y: 50 };
    const nodes = [
        { id: 1, x: 20, y: 20, label: 'PC A' },
        { id: 2, x: 80, y: 20, label: 'PC B' },
        { id: 3, x: 50, y: 80, label: 'PC C' },
    ];

    const sendPacket = (fromId) => {
        // Find target (simple cycle: 1->2, 2->3, 3->1)
        const targetId = fromId === 1 ? 2 : fromId === 2 ? 3 : 1;

        // Start Animation
        setActivePacket({
            id: Date.now(),
            from: fromId,
            to: targetId,
            stage: 'inbound', // inbound (PC->Center), processing, outbound (Center->PC)
            broadcast: false
        });

        // Step 1: Arrives at Center
        setTimeout(() => {
            setActivePacket(prev => ({ ...prev, stage: 'processing' }));

            // Step 2: Leave Center
            setTimeout(() => {
                if (mode === 'HUB') {
                    setActivePacket(prev => ({ ...prev, stage: 'outbound', broadcast: true }));
                } else {
                    setActivePacket(prev => ({ ...prev, stage: 'outbound', broadcast: false }));
                }

                // Step 3: Finish
                setTimeout(() => {
                    setActivePacket(null);
                }, 1000);

            }, 800);
        }, 1000);
    };

    return (
        <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl transition-colors duration-500">

            {/* Header / Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                    <Server className="text-cyan-600 dark:text-cyan-500" size={24} /> Hardware Lab
                </h3>
                <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                    {['HUB', 'SWITCH', 'ROUTER'].map(m => (
                        <button
                            key={m}
                            onClick={() => { setMode(m); setActivePacket(null); }}
                            className={`px-4 py-2 rounded font-bold text-xs transition-all ${mode === m ? 'bg-cyan-600 text-white shadow' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
                        >
                            {m}
                        </button>
                    ))}
                </div>
            </div>

            {/* Simulation Area */}
            <div className="relative h-80 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors duration-500">

                {/* Wires (SVG Lines) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-50">
                    {nodes.map(node => (
                        <line
                            key={node.id}
                            x1={`${node.x}%`} y1={`${node.y}%`}
                            x2={`${center.x}%`} y2={`${center.y}%`}
                            stroke="currentColor" strokeWidth="4"
                            className="text-slate-300 dark:text-slate-700"
                        />
                    ))}
                </svg>

                {/* Central Device */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                    <div className={`w-24 h-24 rounded-lg flex items-center justify-center border-4 shadow-2xl transition-all duration-500 ${mode === 'HUB' ? 'bg-yellow-100 dark:bg-yellow-900/50 border-yellow-500 text-yellow-600 dark:text-yellow-500' : mode === 'SWITCH' ? 'bg-blue-100 dark:bg-blue-900/50 border-blue-500 text-blue-600 dark:text-blue-500' : 'bg-purple-100 dark:bg-purple-900/50 border-purple-500 text-purple-600 dark:text-purple-500'}`}>
                        {mode === 'HUB' && <Grid size={40} />}
                        {mode === 'SWITCH' && <Server size={40} />}
                        {mode === 'ROUTER' && <RouterIcon size={40} />}
                    </div>
                </div>

                {/* Nodes */}
                {nodes.map(node => (
                    <div
                        key={node.id}
                        className="absolute w-20 h-20 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-xl flex flex-col items-center justify-center z-20 shadow-lg transition-colors duration-500"
                        style={{ left: `${node.x}%`, top: `${node.y}%`, transform: 'translate(-50%, -50%)' }}
                    >
                        <Monitor size={24} className="text-slate-400 dark:text-slate-500 mb-2" />
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{node.label}</span>
                        <button
                            onClick={() => sendPacket(node.id)}
                            disabled={!!activePacket}
                            className="mt-2 bg-slate-100 dark:bg-slate-700 hover:bg-cyan-500 dark:hover:bg-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed text-[10px] text-slate-600 dark:text-white px-2 py-1 rounded transition-colors"
                        >
                            Send
                        </button>
                    </div>
                ))}

                {/* Packet Animation */}
                {activePacket && (
                    <>
                        {/* INBOUND PACKET: Node -> Center */}
                        {activePacket.stage === 'inbound' && (
                            <div
                                className="absolute w-4 h-4 rounded-full z-30 animate-[flyIn_1s_ease-in_forwards]"
                                style={{
                                    '--source-x': `${nodes.find(n => n.id === activePacket.from).x}%`,
                                    '--source-y': `${nodes.find(n => n.id === activePacket.from).y}%`,
                                    backgroundColor: '#06b6d4', // Cyan-500
                                    boxShadow: '0 0 15px #06b6d4'
                                }}
                            />
                        )}

                        {/* OUTBOUND PACKET(S): Center -> Node */}
                        {activePacket.stage === 'processing' && mode === 'ROUTER' && (
                            <div className="absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 z-40 bg-black/80 text-white text-[10px] font-mono p-1 rounded animate-in fade-in zoom-in duration-300">
                                Checking Route Table...
                            </div>
                        )}

                        {activePacket.stage === 'outbound' && (
                            nodes.map(node => {
                                // Logic: Who receives this packet?
                                const isSender = node.id === activePacket.from;
                                const isTarget = node.id === activePacket.to;
                                const shouldReceive = activePacket.broadcast ? !isSender : isTarget; // Hub: Everyone (except sender), Switch: Only Target

                                if (!shouldReceive) return null;

                                return (
                                    <div
                                        key={node.id}
                                        className="absolute w-4 h-4 rounded-full z-30 animate-[flyOut_1s_ease-out_forwards]"
                                        style={{
                                            '--target-x': `${node.x}%`,
                                            '--target-y': `${node.y}%`,
                                            backgroundColor: activePacket.broadcast ? '#eab308' : '#06b6d4', // Yellow-500 : Cyan-500
                                            boxShadow: activePacket.broadcast ? '0 0 15px #eab308' : '0 0 15px #06b6d4'
                                        }}
                                    />
                                )
                            })
                        )}
                    </>
                )}

                <style>{`
                    @keyframes flyIn {
                        from { left: var(--source-x); top: var(--source-y); opacity: 1; }
                        to { left: 50%; top: 50%; opacity: 1; }
                    }
                    @keyframes flyOut {
                        from { left: 50%; top: 50%; opacity: 1; }
                        to { left: var(--target-x); top: var(--target-y); opacity: 0; }
                    }
                `}</style>
            </div>

            {/* Explainer Box */}
            <div className="mt-4 p-4 bg-slate-50 dark:bg-black/40 rounded-lg border border-slate-200 dark:border-slate-700/50 transition-colors duration-500">
                <h4 className="font-bold text-sm text-slate-700 dark:text-white mb-2 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700 pb-2">
                    {mode} Behavior Analysis
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                    {mode === 'HUB' && "Hubs are 'dumb'. When PC A sends data to PC B, the Hub blindly repeats that electricity to EVERYONE (PC C also gets it). This causes security issues and traffic jams (collisions)."}
                    {mode === 'SWITCH' && "Switches are 'smart'. The switch checks the destination MAC address. It sees the data is meant for PC B, so it creates a private lane directly to PC B. PC C sees nothing."}
                    {mode === 'ROUTER' && "Routers connect entirely different networks (like your home vs the internet). They read IP addresses to determine the best path for data to travel."}
                </p>
            </div>
        </div>
    );
};

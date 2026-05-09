import React, { useState } from 'react';
import { Home, Globe, Building2, Map, ZoomIn, ZoomOut, Smartphone, Laptop, Printer, Server } from 'lucide-react';

export const NetworkScale = () => {
    const [zoomLevel, setZoomLevel] = useState(0); // 0: LAN, 1: MAN, 2: WAN

    // Helper to render active scene
    const renderScene = () => {
        switch (zoomLevel) {
            case 0: return <LANScene />;
            case 1: return <MANScene />;
            case 2: return <WANScene />;
            default: return null;
        }
    };

    const currentInfo = [
        { title: 'LAN (Local Area Network)', icon: Home, desc: 'Your home or office. Devices connect via WiFi or Ethernet to a central Switch/Router. Speed is high (1Gbps+), latency is low (<1ms).' },
        { title: 'MAN (Metropolitan Area Network)', icon: Building2, desc: 'Connects multiple LANs across a city (e.g., University Campus, City WiFi). Uses fiber optics backbone. Latency ~10ms.' },
        { title: 'WAN (Wide Area Network)', icon: Globe, desc: 'The Internet. Spans countries and continents using undersea cables and satellites. Connects millions of smaller networks. Latency 50-200ms.' }
    ][zoomLevel];

    const Icon = currentInfo.icon;

    return (
        <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl transition-colors duration-500">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                    <Icon className="text-cyan-600 dark:text-cyan-500" size={24} />
                    {currentInfo.title}
                </h3>

                <div className="flex gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                    <button
                        onClick={() => setZoomLevel(Math.max(0, zoomLevel - 1))}
                        disabled={zoomLevel === 0}
                        className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded disabled:opacity-30 transition-colors text-slate-600 dark:text-white"
                        title="Zoom Out"
                    >
                        <ZoomOut size={20} />
                    </button>
                    <div className="px-4 flex items-center justify-center font-mono text-cyan-600 dark:text-cyan-400 w-16 bg-slate-200 dark:bg-black/20 rounded font-bold">
                        x{zoomLevel + 1}
                    </div>
                    <button
                        onClick={() => setZoomLevel(Math.min(2, zoomLevel + 1))}
                        disabled={zoomLevel === 2}
                        className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded disabled:opacity-30 transition-colors text-slate-600 dark:text-white"
                        title="Zoom In"
                    >
                        <ZoomIn size={20} />
                    </button>
                </div>
            </div>

            <div className="relative h-96 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden flex items-center justify-center transition-colors duration-500">
                {renderScene()}
            </div>

            <div className="mt-6 p-4 bg-slate-100 dark:bg-slate-800/50 rounded-lg border-l-4 border-cyan-500 transition-colors duration-500">
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {currentInfo.desc}
                </p>
            </div>
        </div>
    );
};

// --- SCENES ---

const LANScene = () => (
    <div className="relative w-full h-full flex items-center justify-center animate-pulse-slow">
        {/* House Container */}
        <div className="relative w-80 h-64 border-4 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/50 rounded-2xl p-4 flex flex-col items-center shadow-2xl transition-colors duration-500">
            <div className="absolute -top-5 bg-slate-100 dark:bg-slate-800 px-4 py-1 rounded-full border border-slate-300 dark:border-slate-600 text-xs font-bold text-slate-600 dark:text-slate-300">HOME / OFFICE</div>

            {/* Router */}
            <div className="mt-4 mb-8">
                <div className="w-16 h-8 bg-blue-600 rounded flex items-center justify-center shadow-[0_0_15px_blue]">
                    <Server size={16} className="text-white" />
                </div>
                <div className="text-[10px] text-center mt-1 text-blue-600 dark:text-blue-400 font-bold">ROUTER</div>
            </div>

            {/* Devices Grid */}
            <div className="grid grid-cols-3 gap-8 w-full px-4">
                <Device icon={Laptop} label="PC 1" />
                <Device icon={Smartphone} label="Phone" />
                <Device icon={Printer} label="Print" />
            </div>

            {/* WiFi Signals (CSS Animation) */}
            <div className="absolute top-16 left-1/2 -translate-x-1/2">
                <div className="w-32 h-32 border-4 border-cyan-500/20 rounded-full absolute -top-10 -left-16 animate-ping" />
            </div>
        </div>
    </div>
);

const MANScene = () => (
    <div className="relative w-full h-full flex items-center justify-center">
        {/* City Background Hint */}
        <Building2 className="absolute text-slate-300 dark:text-slate-800 w-96 h-96 opacity-20 transition-colors" strokeWidth={0.5} />

        {/* SVG Connections Layer */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-50">
            <line x1="20%" y1="20%" x2="50%" y2="50%" stroke="#a855f7" strokeWidth="2" strokeDasharray="5" />
            <line x1="80%" y1="80%" x2="50%" y2="50%" stroke="#a855f7" strokeWidth="2" strokeDasharray="5" />
            <line x1="80%" y1="20%" x2="50%" y2="50%" stroke="#a855f7" strokeWidth="2" strokeDasharray="5" />
            <line x1="20%" y1="80%" x2="50%" y2="50%" stroke="#a855f7" strokeWidth="2" strokeDasharray="5" />
        </svg>

        {/* Central ISP */}
        <div className="z-10 bg-purple-100 dark:bg-purple-900/80 p-4 rounded-xl border border-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.5)] relative">
            <Server size={32} className="text-purple-700 dark:text-white" />
            <div className="text-xs font-bold text-center mt-2 text-purple-700 dark:text-purple-200">ISP HUB</div>
        </div>

        {/* Connected LANs */}
        <div className="absolute top-[10%] left-[10%]">
            <MiniLAN label="Home" color="text-cyan-500 dark:text-cyan-400" />
        </div>
        <div className="absolute bottom-[10%] right-[10%]">
            <MiniLAN label="Office" color="text-cyan-500 dark:text-cyan-400" />
        </div>
        <div className="absolute top-[10%] right-[10%]">
            <MiniLAN label="Hospital" color="text-red-500 dark:text-red-400" />
        </div>
        <div className="absolute bottom-[10%] left-[10%]">
            <MiniLAN label="School" color="text-yellow-500 dark:text-yellow-400" />
        </div>
    </div>
);

const WANScene = () => (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        {/* World Map Background (Abstract) */}
        <Globe className="text-slate-200 dark:text-slate-800 w-[500px] h-[500px] absolute opacity-50 dark:opacity-30 animate-spin-slow transition-colors" style={{ animationDuration: '60s' }} strokeWidth={0.5} />

        {/* Undersea Cables (SVG Layer) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {/* USA (20,30) -> EU (70,25) */}
            <path d="M 160 120 Q 350 50 560 100" stroke="#10b981" strokeWidth="2" fill="none" className="opacity-50" />

            {/* USA (20,30) -> SA (30,70) */}
            <line x1="20%" y1="30%" x2="30%" y2="70%" stroke="#10b981" strokeWidth="2" className="opacity-50" />

            {/* EU (70,25) -> ASIA (75,60) */}
            <line x1="70%" y1="25%" x2="75%" y2="60%" stroke="#10b981" strokeWidth="2" className="opacity-50" />
        </svg>

        {/* Continents / Major Nodes */}
        <ContinentNode x="20%" y="30%" label="USA" />
        <ContinentNode x="70%" y="25%" label="EU" />
        <ContinentNode x="75%" y="60%" label="ASIA" />
        <ContinentNode x="30%" y="70%" label="SA" />

        <div className="absolute bottom-4 right-4 bg-white/90 dark:bg-slate-900/80 px-4 py-2 rounded text-xs text-green-600 dark:text-green-400 font-mono border border-green-500/30 dark:border-green-900 shadow-lg">
            GLOBAL TRAFFIC: NORMAL
        </div>
    </div>
);

// --- HELPERS ---

const Device = ({ icon: Icon, label }) => (
    <div className="flex flex-col items-center gap-2">
        <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded border border-slate-300 dark:border-slate-600 transition-colors">
            <Icon size={16} className="text-slate-500 dark:text-slate-400" />
        </div>
        <span className="text-[10px] font-bold text-slate-600 dark:text-slate-500">{label}</span>
    </div>
);

const MiniLAN = ({ label, color }) => (
    <div className="flex flex-col items-center gap-1 z-10 bg-white dark:bg-slate-900 p-2 rounded border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
        <Home size={20} className={color} />
        <span className="text-[10px] font-bold text-slate-600 dark:text-slate-500">{label}</span>
    </div>
);

const ContinentNode = ({ x, y, label }) => (
    <div
        className="absolute flex flex-col items-center gap-1 z-10"
        style={{ left: x, top: y }}
    >
        <div className="w-4 h-4 bg-green-500 rounded-full shadow-[0_0_10px_green] animate-ping absolute" />
        <div className="w-4 h-4 bg-green-500 rounded-full relative" />
        <span className="text-xs font-bold text-green-400 bg-black/50 px-1 rounded mt-2">{label}</span>
    </div>
);

const CityConnection = ({ x1, y1, x2, y2 }) => {
    // Note: In a real app we'd calculate exact pixels for SVG lines.
    // Here we just use a simplified visual or would need absolute coords.
    // For this 'fucked' fix, I'll rely on the visual metaphor of the layout without
    // potentially brittle SVG coordinate logic unless the parent is strictly sized.
    // Since we returned a simple div structure for MAN, the SVG lines in the previous version
    // were likely misaligned. 
    return null; // Connections implied by layout for robustness, or add specific SVG layer if critical.
};

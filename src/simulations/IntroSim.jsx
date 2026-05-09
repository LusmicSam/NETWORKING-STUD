import React, { useState } from 'react';
import { Monitor, Server, Activity, Terminal } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const IntroSim = () => {
    const [isPinging, setIsPinging] = useState(false);
    const [packets, setPackets] = useState([]);
    const [logs, setLogs] = useState([]);

    const startPing = () => {
        setIsPinging(true);
        setPackets([]);
        setLogs(prev => [...prev, '> PING 192.168.1.1 (Server)']);

        // Simulate 4 packets
        let count = 0;
        const interval = setInterval(() => {
            if (count >= 4) {
                clearInterval(interval);
                setIsPinging(false);
                setLogs(prev => [...prev, '> Ping statistics: 4 packets transmitted, 4 received, 0% packet loss']);
                return;
            }

            const id = Date.now() + count;
            setPackets(prev => [...prev, { id, status: 'sending' }]);
            setLogs(prev => [...prev, `Reply from 192.168.1.1: bytes=32 time=2ms TTL=64`]);

            setTimeout(() => {
                setPackets(prev => prev.map(p => p.id === id ? { ...p, status: 'received' } : p));
            }, 1500);

            count++;
        }, 1000);
    };

    return (
        <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden transition-colors duration-500">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-cyan-600 dark:text-cyan-400 font-mono text-lg flex items-center gap-2">
                    <Activity size={18} /> NETWORK CONNECTIVITY CHECK
                </h3>
                <span className="text-xs text-yellow-600 dark:text-yellow-500 font-mono animate-pulse">ICMP Protocol: ECHO_REQUEST / ECHO_REPLY</span>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-8 px-8 relative">
                {/* Device A */}
                <div className="flex flex-col items-center gap-2 z-10">
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center border-2 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-colors">
                        <Monitor size={32} className="text-cyan-500 dark:text-cyan-400" />
                    </div>
                    <span className="text-xs font-mono text-slate-600 dark:text-slate-400">CLIENT</span>
                    <span className="text-[10px] font-mono text-slate-500">192.168.1.105</span>
                </div>

                {/* Cable */}
                <div className="absolute left-16 right-16 top-8 h-1 bg-slate-200 dark:bg-slate-800 -z-0"></div>

                {/* Packets Animation */}
                <div className="flex-1 h-16 relative flex items-center justify-center">
                    {packets.map((p) => (
                        <div
                            key={p.id}
                            className={cn(
                                "absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.8)] transition-all duration-1000",
                                p.status === 'sending' ? "bg-cyan-400 left-0 animate-[pingMove_1.5s_linear_forwards]" : "bg-green-400 right-0 opacity-0"
                            )}
                        ></div>
                    ))}
                    {/* We need meaningful CSS animation here. For now, basic visual. */}
                    {isPinging && (
                        <div className="absolute top-12 text-xs font-mono text-cyan-600 dark:text-cyan-500 animate-pulse">
                            Sending ICMP Packets...
                        </div>
                    )}
                </div>

                {/* Device B */}
                <div className="flex flex-col items-center gap-2 z-10">
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center border-2 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-colors">
                        <Server size={32} className="text-purple-500 dark:text-purple-400" />
                    </div>
                    <span className="text-xs font-mono text-slate-600 dark:text-slate-400">SERVER</span>
                    <span className="text-[10px] font-mono text-slate-500">192.168.1.1</span>
                </div>
            </div>

            {/* Terminal Output */}
            <div className="bg-slate-900 text-slate-200 rounded-lg p-4 font-mono text-sm h-48 overflow-y-auto border border-slate-700 shadow-inner">
                <div className="text-slate-500 mb-2">user@netrunner:~$ <span className="text-white">ping 192.168.1.1</span></div>
                {logs.map((log, i) => (
                    <div key={i} className="text-green-400 mb-1">{log}</div>
                ))}
                {!isPinging && logs.length === 0 && (
                    <div className="animate-pulse text-slate-500">_</div>
                )}
            </div>

            <div className="mt-4 flex justify-end">
                <button
                    onClick={startPing}
                    disabled={isPinging}
                    className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-bold transition-all shadow-lg flex items-center gap-2"
                >
                    {isPinging ? <Activity className="animate-spin" size={18} /> : <Terminal size={18} />}
                    {isPinging ? 'Pinging...' : 'Test Connection'}
                </button>
            </div>

            <style>{`
        @keyframes pingMove {
          0% { left: 0; opacity: 1; }
          50% { left: 50%; opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
      `}</style>
        </div>
    );
};

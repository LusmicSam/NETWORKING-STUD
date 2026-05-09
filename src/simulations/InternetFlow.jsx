import React, { useState } from 'react';
import { Globe, Server, Search, Database, ArrowRight } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const InternetFlow = () => {
    const [url, setUrl] = useState('google.com');
    const [step, setStep] = useState(0); // 0: Idle, 1: DNS, 2: TCP, 3: HTTP, 4: Render
    const [log, setLog] = useState([]);

    const startRequest = () => {
        setStep(1);
        setLog(['> Initiating request to ' + url]);

        // Step 1: DNS Resolution
        setTimeout(() => {
            setLog(prev => [...prev, '> DNS Resolver: Found 142.250.190.46']);
            setStep(2);

            // Step 2: TCP Handshake
            setTimeout(() => {
                setLog(prev => [...prev, '> TCP Handshake (SYN -> SYN-ACK -> ACK)']);
                setStep(3);

                // Step 3: HTTP GET
                setTimeout(() => {
                    setLog(prev => [...prev, '> HTTP GET /index.html']);
                    setStep(4);

                    // Step 4: Render
                    setTimeout(() => {
                        setLog(prev => [...prev, '> Response Received: 200 OK', '> Rendering Page...']);
                        setStep(0);
                    }, 1500);
                }, 1500);
            }, 1500);
        }, 1500);
    };

    return (
        <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl transition-colors duration-500">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-blue-600 dark:text-blue-400 font-mono text-lg flex items-center gap-2">
                    <Globe size={18} /> THE INTERNET REQUEST
                </h3>
                <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                    <input
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="bg-transparent text-slate-700 dark:text-slate-300 text-sm px-2 outline-none w-48 font-mono placeholder:text-slate-400"
                        disabled={step > 0}
                    />
                    <button
                        onClick={startRequest}
                        disabled={step > 0}
                        className="bg-blue-600 hover:bg-blue-500 px-3 py-1 rounded text-xs font-bold text-white transition-colors disabled:opacity-50"
                    >
                        GO
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                {/* USER */}
                <div className={cn("p-4 rounded border flex flex-col items-center gap-2 transition-all", step === 0 ? "border-slate-400 dark:border-slate-600" : "border-slate-200 dark:border-slate-800 opacity-50")}>
                    <Search size={24} className="text-slate-400 dark:text-slate-400" />
                    <span className="text-xs font-bold text-slate-500">BROWSER</span>
                </div>

                {/* DNS */}
                <div className={cn("p-4 rounded border flex flex-col items-center gap-2 transition-all", step === 1 ? "border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 scale-105" : "border-slate-200 dark:border-slate-800 opacity-50")}>
                    <Database size={24} className={step === 1 ? "text-yellow-600 dark:text-yellow-500" : "text-slate-400 dark:text-slate-600"} />
                    <span className="text-xs font-bold text-slate-500">DNS SERVER</span>
                    {step === 1 && <span className="text-[10px] text-yellow-600 dark:text-yellow-400 animate-pulse">Resolving IP...</span>}
                </div>

                {/* TCP */}
                <div className={cn("p-4 rounded border flex flex-col items-center gap-2 transition-all", step === 2 ? "border-purple-500 bg-purple-50 dark:bg-purple-900/20 scale-105" : "border-slate-200 dark:border-slate-800 opacity-50")}>
                    <ArrowRight size={24} className={step === 2 ? "text-purple-600 dark:text-purple-500" : "text-slate-400 dark:text-slate-600"} />
                    <span className="text-xs font-bold text-slate-500">TCP CONN</span>
                    {step === 2 && <span className="text-[10px] text-purple-600 dark:text-purple-400 animate-pulse">3-Way Handshake</span>}
                </div>

                {/* SERVER */}
                <div className={cn("p-4 rounded border flex flex-col items-center gap-2 transition-all", step >= 3 ? "border-green-500 bg-green-50 dark:bg-green-900/20 scale-105" : "border-slate-200 dark:border-slate-800 opacity-50")}>
                    <Server size={24} className={step >= 3 ? "text-green-600 dark:text-green-500" : "text-slate-400 dark:text-slate-600"} />
                    <span className="text-xs font-bold text-slate-500">WEB SERVER</span>
                    {step === 3 && <span className="text-[10px] text-green-600 dark:text-green-400 animate-pulse">Serving Data...</span>}
                </div>
            </div>

            {/* Connection Visualizer Line */}
            <div className="relative h-2 bg-slate-200 dark:bg-slate-800 rounded-full mb-6 overflow-hidden">
                <div
                    className="absolute top-0 bottom-0 bg-blue-500 w-1/4 transition-all duration-1000 ease-in-out"
                    style={{
                        left: step === 0 ? '-100%' :
                            step === 1 ? '15%' :
                                step === 2 ? '40%' :
                                    step === 3 ? '65%' : '100%',
                        opacity: step > 0 ? 1 : 0
                    }}
                ></div>
            </div>

            <div className="bg-slate-900 text-slate-200 rounded-lg p-3 font-mono text-xs h-32 overflow-y-auto border border-slate-700 shadow-inner">
                {log.map((l, i) => (
                    <div key={i} className="text-green-400 mb-1">{l}</div>
                ))}
            </div>
        </div>
    );
};

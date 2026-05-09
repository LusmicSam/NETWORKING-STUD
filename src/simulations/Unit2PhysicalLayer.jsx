import React, { useState, useEffect, useRef } from 'react';
import {
    Activity,
    Wifi,
    Zap,
    Minimize2,
    Maximize2,
    Radio,
    ArrowRight,
    TrendingDown,
    AlertTriangle,
    Binary,
    AudioWaveform,
    Cpu
} from 'lucide-react';

// --- SUB-COMPONENT 1: SIGNAL OSCILLOSCOPE (Analog vs Digital) ---
export const SignalOscilloscope = ({ godMode }) => {
    const [signalType, setSignalType] = useState('analog'); // 'analog' | 'digital'
    const [frequency, setFrequency] = useState(50);
    const [amplitude, setAmplitude] = useState(50);
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let time = 0;

        const render = () => {
            time += 0.05 * (frequency / 20); // Speed depends on frequency
            const width = canvas.width;
            const height = canvas.height;
            const centerY = height / 2;

            ctx.clearRect(0, 0, width, height);
            ctx.lineWidth = 3;
            ctx.strokeStyle = signalType === 'analog' ? '#22d3ee' : '#f472b6'; // Cyan vs Pink
            ctx.beginPath();

            for (let x = 0; x < width; x++) {
                let y = centerY;
                const normalizedAmp = (amplitude / 100) * (height / 2.5);

                if (signalType === 'analog') {
                    // Sine Wave
                    y = centerY + Math.sin((x * 0.02 * (frequency / 20)) + time) * normalizedAmp;
                } else {
                    // Square Wave (Digital)
                    // Use Math.sign(Math.sin(...)) to create square wave
                    const sineVal = Math.sin((x * 0.02 * (frequency / 20)) + time);
                    y = centerY + (sineVal > 0 ? -normalizedAmp : normalizedAmp);
                }

                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }

            ctx.stroke();

            // God Mode Overlay: Show sampling points
            if (godMode && signalType === 'analog') {
                ctx.fillStyle = '#eab308';
                for (let x = 0; x < width; x += 20) {
                    let y = centerY + Math.sin((x * 0.02 * (frequency / 20)) + time) * ((amplitude / 100) * (height / 2.5));
                    ctx.beginPath();
                    ctx.arc(x, y, 2, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();
        return () => cancelAnimationFrame(animationFrameId);
    }, [signalType, frequency, amplitude, godMode]);

    return (
        <div className="p-6 bg-slate-900 rounded-xl border border-slate-700">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-cyan-400 font-mono text-lg flex items-center gap-2">
                    <Activity size={18} /> SIGNAL OSCILLOSCOPE
                </h3>
                <div className="flex bg-slate-800 rounded p-1">
                    <button onClick={() => setSignalType('analog')} className={`px-3 py-1 text-xs font-bold rounded ${signalType === 'analog' ? 'bg-cyan-600 text-white' : 'text-slate-400'}`}>ANALOG</button>
                    <button onClick={() => setSignalType('digital')} className={`px-3 py-1 text-xs font-bold rounded ${signalType === 'digital' ? 'bg-pink-600 text-white' : 'text-slate-400'}`}>DIGITAL</button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-black rounded-lg border border-slate-700 overflow-hidden relative">
                    <canvas ref={canvasRef} width={600} height={300} className="w-full h-64 cursor-crosshair" />
                    <div className="absolute top-2 left-2 text-[10px] font-mono text-slate-500">
                        TIME DOMAIN REPRENTATION <br />
                        {godMode ? `FREQ: ${frequency}Hz | AMP: ${amplitude}V` : ''}
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Controls */}
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold text-slate-400">
                            <span>FREQUENCY (Hz)</span>
                            <span>{frequency}</span>
                        </div>
                        <input type="range" min="10" max="100" value={frequency} onChange={(e) => setFrequency(e.target.value)} className="w-full accent-cyan-500" />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold text-slate-400">
                            <span>AMPLITUDE (V)</span>
                            <span>{amplitude}</span>
                        </div>
                        <input type="range" min="10" max="100" value={amplitude} onChange={(e) => setAmplitude(e.target.value)} className="w-full accent-cyan-500" />
                    </div>

                    <div className="p-4 bg-slate-800 rounded border border-slate-700 text-xs text-slate-300 leading-relaxed">
                        <strong>Concept:</strong> {signalType === 'analog' ?
                            "Analog signals are continuous waves (Sine waves). Used in human voice, old radios." :
                            "Digital signals are discrete (0 or 1). Less susceptible to noise but require more bandwidth."}
                    </div>
                </div>
            </div>
        </div>
    );
};


// --- SUB-COMPONENT 2: IMPAIRMENT SIMULATOR (Attenuation & Noise) ---
export const ImpairmentSimulator = ({ godMode }) => {
    const [distance, setDistance] = useState(0); // 0 to 100km
    const [noise, setNoise] = useState(0); // 0 to 100%

    // Calculate Signal Strength based on distance (Attenuation)
    const initialStrength = 100;
    const signalStrength = Math.max(0, initialStrength - (distance * 0.8));

    // Calculate Quality based on Signal-to-Noise Ratio (SNR) approximation
    const signalQuality = Math.max(0, signalStrength - noise);

    return (
        <div className="p-6 bg-slate-900 rounded-xl border border-slate-700 mt-8">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-orange-400 font-mono text-lg flex items-center gap-2">
                    <TrendingDown size={18} /> TRANSMISSION IMPAIRMENTS
                </h3>
            </div>

            <div className="relative h-24 bg-slate-950 rounded-lg border border-slate-800 flex items-center px-4 mb-6 overflow-hidden">

                {/* Transmission Line */}
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-700"></div>

                {/* The Signal Packet traveling */}
                <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white transition-all duration-300 z-10 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                    style={{
                        marginLeft: `${distance}%`,
                        backgroundColor: `rgba(34, 197, 94, ${signalQuality / 100})`, // Fades out
                        transform: `scale(${0.5 + (signalStrength / 200)})`, // Shrinks
                        filter: `blur(${noise / 20}px)` // Gets blurry with noise
                    }}
                >
                    DATA
                </div>

                {/* Noise Particles overlay */}
                {noise > 20 && (
                    <div className="absolute inset-0 pointer-events-none opacity-50" style={{ backgroundImage: 'url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPjwvc3ZnPg==")' }}></div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <label className="text-xs font-bold text-slate-400 flex justify-between mb-2">
                        <span>DISTANCE (Attenuation)</span>
                        <span className="text-orange-400">{distance} km</span>
                    </label>
                    <input type="range" value={distance} onChange={(e) => setDistance(parseInt(e.target.value))} className="w-full accent-orange-500" />
                    <p className="text-[10px] text-slate-500 mt-1">Loss of energy as signal travels through media.</p>
                </div>

                <div>
                    <label className="text-xs font-bold text-slate-400 flex justify-between mb-2">
                        <span>NOISE INTERFERENCE</span>
                        <span className="text-red-400">{noise} %</span>
                    </label>
                    <input type="range" value={noise} onChange={(e) => setNoise(parseInt(e.target.value))} className="w-full accent-red-500" />
                    <p className="text-[10px] text-slate-500 mt-1">External signals (Thermal, Cross-talk, Impulse) corrupting data.</p>
                </div>
            </div>

            <div className="mt-6 flex gap-4">
                <div className="flex-1 bg-slate-800 p-3 rounded text-center">
                    <div className="text-[10px] text-slate-500 uppercase">Signal Strength</div>
                    <div className={`text-xl font-mono font-bold ${signalStrength < 30 ? 'text-red-500' : 'text-green-400'}`}>
                        {Math.round(signalStrength)}%
                    </div>
                </div>
                <div className="flex-1 bg-slate-800 p-3 rounded text-center">
                    <div className="text-[10px] text-slate-500 uppercase">Data Integrity</div>
                    <div className={`text-xl font-mono font-bold ${signalQuality < 50 ? 'text-red-500' : 'text-cyan-400'}`}>
                        {signalQuality === 0 ? 'CORRUPTED' : 'VALID'}
                    </div>
                </div>
            </div>

            {godMode && (
                <div className="mt-4 p-2 bg-yellow-900/20 border border-yellow-700/50 rounded text-xs text-yellow-500 font-mono">
                    SHANNON CAPACITY: C = B * log2(1 + SNR) <br />
                    If Noise increases, SNR drops, Capacity drops to 0.
                </div>
            )}
        </div>
    )
}


// --- SUB-COMPONENT 3: LINE CODING LAB (Digital-to-Digital) ---
export const LineCodingLab = ({ godMode }) => {
    const [codingType, setCodingType] = useState('NRZ-L');
    const data = [1, 0, 1, 1, 0, 0, 1, 0];

    const renderWaveform = () => {
        return (
            <div className="flex h-32 items-center bg-slate-950 border border-slate-800 rounded-lg overflow-hidden relative">
                <div className="absolute top-1/2 left-0 w-full border-t border-slate-700/50 border-dashed"></div>
                {data.map((bit, i) => {
                    let path = "";
                    let color = "#38bdf8";

                    if (codingType === 'NRZ-L') {
                        // Non-Return to Zero Level: 1 = Low, 0 = High (common convention)
                        // Let's use: 0 = High (+V), 1 = Low (-V)
                        const isHigh = bit === 0;
                        path = isHigh ? "M0,20 L100,20" : "M0,80 L100,80";
                    } else if (codingType === 'NRZ-I') {
                        // Non-Return to Zero Invert: 1 = Invert voltage, 0 = No change
                        // This requires state, simplified for visual: 
                        // Just assume toggle on 1
                        const isTransition = bit === 1;
                        path = isTransition ? "M0,80 L50,20 L100,20" : "M0,20 L100,20"; // Simplified visual
                    } else if (codingType === 'Manchester') {
                        // Manchester: 0 = High-to-Low, 1 = Low-to-High
                        path = bit === 0 ? "M0,20 L50,20 L50,80 L100,80" : "M0,80 L50,80 L50,20 L100,20";
                    } else if (codingType === 'Diff-Man') {
                        // Differential Manchester: 0 = Transition at start, 1 = No transition
                        path = bit === 0 ? "M0,20 L0,80 L50,80 L50,20 L100,20" : "M0,20 L50,20 L50,80 L100,80";
                    }

                    return (
                        <div key={i} className="flex-1 h-full border-r border-slate-800 relative">
                            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                                <path d={path} stroke={color} strokeWidth="4" fill="none" />
                            </svg>
                            <div className="absolute top-2 left-2 font-mono text-xs text-slate-500">{bit}</div>
                        </div>
                    );
                })}
            </div>
        );
    };

    return (
        <div className="p-6 bg-slate-900 rounded-xl border border-slate-700 mt-8">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-blue-400 font-mono text-lg flex items-center gap-2">
                    <Binary size={18} /> LINE CODING (Digital-to-Digital)
                </h3>
                <select
                    value={codingType}
                    onChange={(e) => setCodingType(e.target.value)}
                    className="bg-slate-800 text-xs text-white p-2 rounded border border-slate-700 outline-none focus:border-blue-500"
                >
                    <option value="NRZ-L">NRZ-L (Non-Return Zero Level)</option>
                    <option value="NRZ-I">NRZ-I (Invert on Ones)</option>
                    <option value="Manchester">Manchester (IEEE 802.3)</option>
                    <option value="Diff-Man">Differential Manchester</option>
                </select>
            </div>

            {renderWaveform()}

            <div className="mt-4 p-3 bg-slate-800 rounded border border-slate-700 text-xs text-slate-300">
                <strong>How it works:</strong>
                {codingType === 'NRZ-L' && " Voltage level determines bit value. Problem: No synchronization (clock recovery) for long strings of 0s or 1s."}
                {codingType === 'NRZ-I' && " Voltage changes (inverts) when a '1' is sent. Solves some sync issues but not all."}
                {codingType === 'Manchester' && " Bit value is determined by transition in the MIDDLE of the interval. 0 = High->Low. Always self-synchronizing."}
                {codingType === 'Diff-Man' && " Transition at the START of interval means '0'. No transition means '1'. Used in Token Ring."}
            </div>
        </div>
    );
};

// --- SUB-COMPONENT 4: PCM FACTORY (Analog-to-Digital) ---
export const PCMFactory = ({ godMode }) => {
    const [samplingRate, setSamplingRate] = useState(5); // Low to High
    const [bitDepth, setBitDepth] = useState(2); // 2-bit to 4-bit

    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const w = canvas.width;
        const h = canvas.height;

        // Draw Background
        ctx.fillStyle = '#020617';
        ctx.fillRect(0, 0, w, h);

        // Draw Analog Wave
        ctx.beginPath();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2;
        for (let x = 0; x < w; x++) {
            const y = h / 2 + Math.sin(x * 0.02) * (h / 3);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Draw Samples
        const sampleStep = 100 / samplingRate;
        const levels = Math.pow(2, bitDepth);
        const levelStep = h / levels;

        ctx.fillStyle = '#22c55e';
        ctx.strokeStyle = '#22c55e';

        // Draw Quantization Grid if God Mode
        if (godMode) {
            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 1;
            for (let i = 0; i < levels; i++) {
                ctx.beginPath();
                ctx.moveTo(0, i * levelStep);
                ctx.lineTo(w, i * levelStep);
                ctx.stroke();
            }
        }

        // Draw Digital Steps (PCM)
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 3;
        ctx.beginPath();
        let prevX = 0;
        let prevY = h / 2;

        for (let x = 0; x < w; x += sampleStep) {
            const trueY = h / 2 + Math.sin(x * 0.02) * (h / 3);
            // Quantize Y
            const levelIndex = Math.floor(trueY / levelStep);
            const quantizedY = levelIndex * levelStep + (levelStep / 2);

            // Draw Hold line
            ctx.moveTo(prevX, prevY);
            ctx.lineTo(x, prevY);
            // Draw Jump line
            ctx.lineTo(x, quantizedY);

            // Draw Sample Dot
            ctx.fillStyle = '#facc15';
            ctx.fillRect(x - 2, quantizedY - 2, 4, 4);

            prevX = x;
            prevY = quantizedY;
        }
        ctx.stroke();

    }, [samplingRate, bitDepth, godMode]);

    return (
        <div className="p-6 bg-slate-900 rounded-xl border border-slate-700 mt-8">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-green-400 font-mono text-lg flex items-center gap-2">
                    <AudioWaveform size={18} /> PCM FACTORY (Analog-to-Digital)
                </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                    <canvas ref={canvasRef} width={500} height={200} className="w-full bg-slate-950 rounded border border-slate-800"></canvas>
                </div>
                <div className="space-y-6">
                    <div>
                        <label className="text-xs text-slate-400 font-bold">SAMPLING RATE (Nyquist)</label>
                        <input type="range" min="2" max="20" value={samplingRate} onChange={(e) => setSamplingRate(parseInt(e.target.value))} className="w-full accent-green-500" />
                        <div className="text-[10px] text-slate-500 mt-1">More samples = smoother curve but more data.</div>
                    </div>
                    <div>
                        <label className="text-xs text-slate-400 font-bold">BIT DEPTH (Quantization)</label>
                        <input type="range" min="2" max="5" value={bitDepth} onChange={(e) => setBitDepth(parseInt(e.target.value))} className="w-full accent-green-500" />
                        <div className="text-[10px] text-slate-500 mt-1">{Math.pow(2, bitDepth)} Levels. Higher = less quantization noise.</div>
                    </div>
                </div>
            </div>

            {godMode && (
                <div className="mt-4 text-xs font-mono text-yellow-500 bg-yellow-900/10 p-2 rounded border border-yellow-700/30">
                    PCM PROCESS: PAM (Sampling) &rarr; Quantization (Rounding) &rarr; Encoding (Binary). <br />
                    Standard Telephone: 8000 samples/sec * 8 bits = 64 kbps.
                </div>
            )}
        </div>
    )
}

// --- SUB-COMPONENT 5: MODULATION LAB (Digital-to-Analog) ---
export const ModulationLab = ({ godMode }) => {
    const [technique, setTechnique] = useState('ASK'); // ASK, FSK, PSK, QAM
    const dataBits = [1, 0, 1, 1, 0, 1, 0, 0];

    return (
        <div className="p-6 bg-slate-900 rounded-xl border border-slate-700 mt-8">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-purple-400 font-mono text-lg flex items-center gap-2">
                    <Radio size={18} /> DIGITAL-TO-ANALOG MODULATION
                </h3>
                <div className="flex bg-slate-800 rounded p-1">
                    {['ASK', 'FSK', 'PSK', 'QAM'].map(t => (
                        <button key={t} onClick={() => setTechnique(t)} className={`px-3 py-1 text-xs font-bold rounded ${technique === t ? 'bg-purple-600 text-white' : 'text-slate-400'}`}>
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            {/* Bit Stream Visualization */}
            <div className="flex mb-2">
                {dataBits.map((bit, i) => (
                    <div key={i} className="flex-1 text-center font-mono font-bold text-white border-b border-slate-700 pb-2">
                        {bit}
                    </div>
                ))}
            </div>

            {/* Waveform Visualization */}
            <div className="flex h-32 bg-slate-950 rounded-lg border border-slate-800 overflow-hidden items-center">
                {technique === 'QAM' ? (
                    // Special Visualization for QAM (Constellation Diagram Concept)
                    <div className="w-full h-full flex items-center justify-center relative">
                        <div className="absolute inset-0 flex items-center justify-center opacity-20">
                            <div className="w-full h-[1px] bg-purple-500"></div>
                            <div className="h-full w-[1px] bg-purple-500 absolute"></div>
                        </div>
                        <div className="text-center z-10">
                            <div className="text-2xl font-bold text-white mb-2">QAM-16</div>
                            <div className="text-xs text-slate-400">Combines Amplitude + Phase. <br /> Sends multiple bits per signal (baud).</div>
                            <div className="grid grid-cols-4 gap-2 mt-4 opacity-70">
                                {[...Array(16)].map((_, i) => <div key={i} className="w-2 h-2 bg-purple-400 rounded-full shadow-[0_0_5px_purple]"></div>)}
                            </div>
                        </div>
                    </div>
                ) : (
                    dataBits.map((bit, i) => {
                        // Define waveform properties based on bit and technique
                        let waveClass = "";

                        if (technique === 'ASK') {
                            // Amplitude Shift Keying: 1 = High Amp, 0 = Low Amp (or Zero)
                            waveClass = bit === 1 ? "h-full opacity-100" : "h-1/3 opacity-50";
                        } else if (technique === 'FSK') {
                            return (
                                <div key={i} className="flex-1 h-full border-r border-slate-800/50 relative overflow-hidden">
                                    <svg width="100%" height="100%" preserveAspectRatio="none">
                                        <path
                                            d={bit === 1
                                                ? "M0,64 Q5,0 10,64 T20,64 T30,64 T40,64 T50,64" // Tighter waves (High Freq)
                                                : "M0,64 Q25,0 50,64" // Wider wave (Low Freq)
                                            }
                                            stroke="#c084fc" strokeWidth="2" fill="none"
                                            transform="scale(1, 0.8) translate(0, 10)"
                                        />
                                    </svg>
                                    <div className="absolute bottom-1 left-1 text-[8px] text-slate-600">{bit === 1 ? 'High Freq' : 'Low Freq'}</div>
                                </div>
                            )
                        } else {
                            // PSK (Phase Shift Keying)
                            return (
                                <div key={i} className="flex-1 h-full border-r border-slate-800/50 relative overflow-hidden">
                                    <svg width="100%" height="100%" preserveAspectRatio="none">
                                        <path
                                            d={bit === 1
                                                ? "M0,64 Q25,0 50,64" // Normal Sine
                                                : "M0,64 Q25,128 50,64" // Inverted Sine (180 deg)
                                            }
                                            stroke="#c084fc" strokeWidth="2" fill="none"
                                            transform="scale(1, 0.8) translate(0, 10)"
                                        />
                                    </svg>
                                    <div className="absolute bottom-1 left-1 text-[8px] text-slate-600">{bit === 1 ? '0°' : '180°'}</div>
                                </div>
                            )
                        }

                        // Fallback render for ASK
                        return (
                            <div key={i} className="flex-1 h-full border-r border-slate-800/50 flex items-center justify-center">
                                <div className={`w-full bg-purple-500/20 ${waveClass} flex items-center justify-center`}>
                                    <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                                        <path d="M0,50 Q25,0 50,50 T100,50" stroke="#c084fc" strokeWidth="2" fill="none" />
                                    </svg>
                                </div>
                            </div>
                        )
                    })
                )}
            </div>

            <div className="mt-4 text-xs text-slate-400">
                <strong>Definition:</strong>
                {technique === 'ASK' && " Amplitude Shift Keying: Varying the Amplitude (height) to represent 1s and 0s. Simple but susceptible to noise."}
                {technique === 'FSK' && " Frequency Shift Keying: Varying the Frequency (speed) to represent 1s and 0s. Used in old modems."}
                {technique === 'PSK' && " Phase Shift Keying: Varying the Phase (start angle) of the wave. Complex but efficient. Used in WiFi."}
                {technique === 'QAM' && " Quadrature Amplitude Modulation: A hybrid of ASK and PSK. Changes both Amplitude and Phase to send MORE bits per second."}
            </div>
        </div>
    )
}

// --- MAIN EXPORT COMPONENT ---
export const Unit2PhysicalLayer = ({ godMode }) => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="bg-slate-800/50 p-4 rounded-lg border-l-4 border-cyan-500 text-sm text-slate-300">
                <h4 className="font-bold text-white mb-1 flex items-center gap-2">
                    <Wifi size={16} /> UNIT II: PHYSICAL LAYER
                </h4>
                <p>Comprehensive breakdown of Signaling, Media, and Conversion techniques.</p>
            </div>

            <SignalOscilloscope godMode={godMode} />
            <ImpairmentSimulator godMode={godMode} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <LineCodingLab godMode={godMode} />
                <PCMFactory godMode={godMode} />
            </div>

            <ModulationLab godMode={godMode} />

            {godMode && (
                <div className="p-4 border border-yellow-600/30 bg-yellow-900/10 rounded-lg">
                    <h4 className="text-yellow-500 font-mono text-sm font-bold mb-2 flex items-center gap-2">
                        <AlertTriangle size={14} /> EXAM CHEAT SHEET
                    </h4>
                    <ul className="list-disc list-inside text-xs text-yellow-200/80 space-y-1 font-mono">
                        <li><strong>Nyquist Theorem:</strong> Max Data Rate = 2 × Bandwidth × log2(L) (Noiseless)</li>
                        <li><strong>Shannon Capacity:</strong> Capacity = Bandwidth × log2(1 + SNR) (Noisy)</li>
                        <li><strong>PCM:</strong> Pulse Code Modulation is the standard for Digital Audio (Sampling &rarr; Quantizing &rarr; Encoding).</li>
                        <li><strong>Guided Media:</strong> Twisted Pair (LAN), Coax (TV), Fiber Optic (Backbone/Light).</li>
                        <li><strong>Line Coding:</strong> Manchester is used in Ethernet because it is self-synchronizing.</li>
                    </ul>
                </div>
            )}
        </div>
    );
};

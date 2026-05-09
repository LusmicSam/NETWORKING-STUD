import React, { useRef, useEffect } from 'react';
import { Brain, BookOpen } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Component Imports
import { InteractiveText } from './InteractiveText';
import { QuizEngine } from './QuizEngine';
import { FinalExam } from './FinalExam';

// Simulations
import { IntroSim } from '../simulations/IntroSim';
import { HardwareLab } from '../simulations/HardwareLab';
import { InternetFlow } from '../simulations/InternetFlow';
import { TopologySim } from '../simulations/TopologySim';
import { OSIVisualizer } from '../simulations/OSIVisualizer';
import { NetworkScale } from '../simulations/NetworkScale';
import { BitManipulator } from '../simulations/BitManipulator';
import { LogicPlayground } from '../simulations/LogicPlayground';
import { MemoryGrid } from '../simulations/MemoryGrid';
import { Unit2PhysicalLayer } from '../simulations/Unit2PhysicalLayer';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const ModuleRenderer = ({ module }) => {
    const containerRef = useRef(null);
    const topRef = useRef(null);

    // Scroll to top on module change
    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [module.id]);

    // Special Case: Final Exam
    if (module.id === 'final-exam') {
        return <FinalExam />;
    }

    const renderSimulation = () => {
        if (module.id === 'intro') {
            return <IntroSim />;
        }

        if (module.id === 'physical_layer') {
            return <Unit2PhysicalLayer />;
        }

        if (module.id === 'binary') {
            return <BitManipulator />;
        }

        if (module.id === 'logic') {
            return <LogicPlayground />;
        }

        if (module.id === 'hardware') {
            return <HardwareLab />;
        }

        if (module.id === 'topologies') {
            return <TopologySim />;
        }

        if (module.id === 'types') {
            return <NetworkScale />;
        }

        if (module.id === 'internet') {
            return <InternetFlow />;
        }

        if (module.id === 'models') {
            return <OSIVisualizer />;
        }

        return null; // Default
    };

    return (
        <div ref={containerRef} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">

            {/* Header Section */}
            <section className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-black text-slate-800 dark:text-white tracking-tight">{module.title}</h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">{module.description}</p>
            </section>

            {/* Interactive Text Content */}
            <section className="bg-white/50 dark:bg-slate-900/50 p-6 rounded-xl border border-slate-200 dark:border-slate-800/50 backdrop-blur-sm shadow-sm">
                <div className="flex items-center gap-2 mb-4 text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-widest text-xs">
                    <BookOpen size={16} /> Learning Material
                </div>

                <div className="prose prose-slate dark:prose-invert max-w-none">
                    {module.content.split('\n').map((line, i) => {
                        const trimmed = line.trim();
                        if (trimmed === '') return <br key={i} />;
                        if (trimmed.startsWith('###')) return <h3 key={i} className="text-xl font-bold text-slate-800 dark:text-white mt-6 mb-3">{trimmed.replace('###', '')}</h3>;
                        if (trimmed.startsWith('#')) return <h2 key={i} className="text-2xl font-bold text-slate-800 dark:text-white mt-8 mb-4 border-b border-slate-200 dark:border-slate-700 pb-2">{trimmed.replace('#', '')}</h2>;
                        if (trimmed.startsWith('-')) return <li key={i} className="ml-4 text-slate-700 dark:text-slate-300 mb-1 list-disc"><InteractiveText content={trimmed.replace('-', '')} /></li>;

                        return <div key={i} className="mb-2 text-slate-700 dark:text-slate-300"><InteractiveText content={line} /></div>;
                    })}
                </div>
            </section>

            {/* Simulation Area */}
            <section>
                <div className="mb-4 flex items-center gap-2 text-purple-600 dark:text-purple-400 font-bold uppercase tracking-widest text-xs">
                    <Brain size={16} /> Interactive Lab
                </div>
                {renderSimulation()}
            </section>

            {/* Quiz Section */}
            <QuizEngine module={module} />

        </div>
    );
};

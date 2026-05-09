import React, { useState } from 'react';
import { CheckCircle, XCircle, Terminal } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const QuizEngine = ({ module }) => {
    const [answers, setAnswers] = useState({});
    const [showExplanation, setShowExplanation] = useState({});

    // Reset state when module changes
    React.useEffect(() => {
        setAnswers({});
        setShowExplanation({});
    }, [module]);

    if (!module.quiz || module.quiz.length === 0) return null;

    const handleAnswer = (qIdx, optionIdx) => {
        const isCorrect = module.quiz[qIdx].answer === optionIdx;
        setAnswers(prev => ({ ...prev, [qIdx]: isCorrect ? 'correct' : 'wrong' }));
        setShowExplanation(prev => ({ ...prev, [qIdx]: true }));
    };

    return (
        <section className="pt-8 border-t border-slate-800">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <CheckCircle size={24} className="text-cyan-500" />
                Knowledge Check
            </h3>

            <div className="grid grid-cols-1 gap-6">
                {module.quiz.map((q, qIdx) => {
                    const status = answers[qIdx];

                    return (
                        <div key={qIdx} className={cn(
                            "p-6 rounded-xl border transition-all duration-300",
                            status === 'correct' ? "bg-green-900/10 border-green-500/30" : "bg-slate-800 border-slate-700"
                        )}>
                            <div className="font-semibold text-lg text-slate-200 mb-4 flex items-start justify-between">
                                <span>{qIdx + 1}. {q.question}</span>
                                {status === 'correct' && <CheckCircle className="text-green-500" size={20} />}
                                {status === 'wrong' && <XCircle className="text-red-500" size={20} />}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {q.options.map((opt, oIdx) => {
                                    const isAnswer = oIdx === q.answer;

                                    return (
                                        <button
                                            key={oIdx}
                                            disabled={status === 'correct'}
                                            onClick={() => handleAnswer(qIdx, oIdx)}
                                            className={cn(
                                                "p-3 rounded-lg text-left text-sm font-medium border transition-all",
                                                status === 'correct' && isAnswer
                                                    ? "bg-green-600 text-white border-green-600 shadow-[0_0_15px_rgba(34,197,94,0.4)]"
                                                    : status === 'wrong' && !isAnswer
                                                        ? "opacity-50"
                                                        : "hover:bg-slate-700 border-slate-600 bg-slate-800"
                                            )}
                                        >
                                            {opt}
                                        </button>
                                    );
                                })}
                            </div>

                            {(status === 'correct' || status === 'wrong') && (
                                <div className="mt-4 p-3 rounded text-sm flex gap-3 animate-in fade-in slide-in-from-top-1 bg-slate-900/50 text-slate-400">
                                    <div className="mt-1"><Terminal size={14} /></div>
                                    <div>
                                        <span className="font-bold block text-xs uppercase opacity-70 mb-1">
                                            EXPLANATION:
                                        </span>
                                        {q.explanation}
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

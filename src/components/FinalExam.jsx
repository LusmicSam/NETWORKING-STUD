import React, { useState } from 'react';
import { MODULES } from '../data/modules';
import { CheckCircle, XCircle, Award, RotateCcw } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const FinalExam = () => {
    const [started, setStarted] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);
    const [answers, setAnswers] = useState({}); // Metadata for review

    // Flatten all quizzes into one big exam
    const allQuestions = React.useMemo(() => {
        return MODULES.flatMap(m =>
            (m.quiz || []).map(q => ({ ...q, moduleTitle: m.title }))
        ).sort(() => Math.random() - 0.5).slice(0, 15); // Random 15 questions
    }, []);

    const handleStart = () => {
        setStarted(true);
        setFinished(false);
        setCurrentQuestion(0);
        setScore(0);
        setAnswers({});
    };

    const handleAnswer = (optionIdx) => {
        const q = allQuestions[currentQuestion];
        const isCorrect = q.answer === optionIdx;

        if (isCorrect) setScore(s => s + 1);

        setAnswers(prev => ({
            ...prev,
            [currentQuestion]: {
                question: q.question,
                userAnswer: q.options[optionIdx],
                correctAnswer: q.options[q.answer],
                isCorrect
            }
        }));

        if (currentQuestion + 1 < allQuestions.length) {
            setCurrentQuestion(c => c + 1);
        } else {
            setFinished(true);
        }
    };

    if (!started) {
        return (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center space-y-6 animate-in fade-in zoom-in duration-500">
                <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-600 rounded-full flex items-center justify-center shadow-lg mb-4">
                    <Award size={48} className="text-white" />
                </div>
                <h2 className="text-4xl font-black text-white">Final Certification Exam</h2>
                <p className="text-slate-400 max-w-md text-lg">
                    Test your knowledge across all networking topics.
                    There are {allQuestions.length} questions selected randomly from the curriculum.
                </p>
                <button
                    onClick={handleStart}
                    className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xl shadow-xl transition-all hover:scale-105 active:scale-95"
                >
                    Start Exam
                </button>
            </div>
        );
    }

    if (finished) {
        const percentage = Math.round((score / allQuestions.length) * 100);
        const passed = percentage >= 70;

        return (
            <div className="flex flex-col items-center justify-center p-8 text-center space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className={cn(
                    "w-32 h-32 rounded-full flex items-center justify-center shadow-2xl mb-4 border-4",
                    passed ? "bg-green-600 border-green-400" : "bg-red-600 border-red-400"
                )}>
                    {passed ? <CheckCircle size={64} className="text-white" /> : <XCircle size={64} className="text-white" />}
                </div>

                <h2 className="text-5xl font-black text-white">{percentage}%</h2>
                <h3 className="text-2xl font-bold text-slate-200">
                    {passed ? "Certification Achieved!" : "Keep Studying!"}
                </h3>

                <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 w-full max-w-2xl text-left">
                    <h4 className="font-bold text-slate-400 mb-4 uppercase text-xs tracking-widest">Performance Review</h4>
                    <div className="space-y-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                        {Object.values(answers).map((a, i) => (
                            <div key={i} className={cn("p-3 rounded text-sm border-l-4", a.isCorrect ? "bg-green-900/10 border-green-500" : "bg-red-900/10 border-red-500")}>
                                <div className="font-medium text-slate-200">{i + 1}. {a.question}</div>
                                {!a.isCorrect && (
                                    <div className="text-xs text-red-400 mt-1">
                                        You chose: {a.userAnswer} <span className="text-slate-500 mx-1">|</span> Correct: {a.correctAnswer}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <button
                    onClick={handleStart}
                    className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-bold flex items-center gap-2 transition-all"
                >
                    <RotateCcw size={18} /> Retry Exam
                </button>
            </div>
        );
    }

    const q = allQuestions[currentQuestion];

    return (
        <div className="max-w-2xl mx-auto py-12 px-6">
            <div className="flex justify-between items-center mb-8">
                <span className="text-slate-500 font-mono text-sm">QUESTION {currentQuestion + 1} / {allQuestions.length}</span>
                <span className="text-slate-500 font-mono text-sm">SCORE: {score}</span>
            </div>

            <div className="w-full bg-slate-800 h-2 rounded-full mb-8 overflow-hidden">
                <div
                    className="bg-blue-500 h-full transition-all duration-300 ease-out"
                    style={{ width: `${((currentQuestion) / allQuestions.length) * 100}%` }}
                ></div>
            </div>

            <div className="bg-slate-900/80 backdrop-blur border border-slate-700/50 p-8 rounded-2xl shadow-2xl">
                <h3 className="text-2xl font-bold text-white mb-2">{q.question}</h3>
                <span className="text-xs text-blue-400 font-bold uppercase tracking-wider mb-8 block">{q.moduleTitle}</span>

                <div className="space-y-3">
                    {q.options.map((opt, i) => (
                        <button
                            key={i}
                            onClick={() => handleAnswer(i)}
                            className="w-full text-left p-4 rounded-xl bg-slate-800 hover:bg-blue-600/20 hover:border-blue-500 border border-slate-700 transition-all group"
                        >
                            <span className="inline-block w-6 h-6 rounded-full bg-slate-700 text-slate-400 text-xs flex items-center justify-center mr-3 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                {String.fromCharCode(65 + i)}
                            </span>
                            <span className="text-slate-200 group-hover:text-white font-medium">{opt}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div >
    );
};

import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Coffee, Brain, Armchair } from 'lucide-react';
import { useTimerContext } from '../context/TimerContext';
import { cn } from '../lib/utils';

export function FocusTimer() {
    const { mode, timeLeft, isActive, progress, switchMode, toggleTimer, resetTimer, currentModeConfig, timerModes } = useTimerContext();

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')} `;
    };

    const radius = 120;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
        <div className="flex flex-col items-center justify-center h-full max-w-md mx-auto">
            <div className="flex gap-2 mb-8 bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800">
                {Object.keys(timerModes).map((key) => {
                    const m = timerModes[key];
                    const isSelected = mode === key;
                    const Icon = key === 'FOCUS' ? Brain : key === 'SHORT_BREAK' ? Coffee : Armchair;

                    return (
                        <button
                            key={key}
                            onClick={() => switchMode(key)}
                            className={cn(
                                "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-2",
                                isSelected
                                    ? "bg-slate-800 text-white shadow-sm"
                                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                            )}
                        >
                            <Icon className="w-4 h-4" />
                            {m.label}
                        </button>
                    );
                })}
            </div>

            <div className="relative mb-12 group w-full max-w-[320px] aspect-square flex items-center justify-center">
                {/* Glow effect */}
                <div className={cn(
                    "absolute inset-0 rounded-full blur-3xl opacity-20 transition-colors duration-500",
                    mode === 'FOCUS' ? "bg-blue-500" : mode === 'SHORT_BREAK' ? "bg-green-500" : "bg-purple-500"
                )} />

                <svg className="transform -rotate-90 w-full h-full relative z-10" viewBox="0 0 320 320">
                    <circle
                        cx="160"
                        cy="160"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        className="text-slate-800"
                    />
                    <motion.circle
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 0.5 }}
                        cx="160"
                        cy="160"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeLinecap="round"
                        className={cn("transition-colors duration-500", currentModeConfig.color)}
                    />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                    <span className={cn("text-5xl sm:text-6xl font-bold tracking-tighter font-mono transition-colors duration-500", currentModeConfig.color)}>
                        {formatTime(timeLeft)}
                    </span>
                    <span className="text-slate-400 mt-2 font-medium tracking-wide uppercase text-sm">
                        {isActive ? 'Focusing' : 'Paused'}
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-6">
                <button
                    onClick={resetTimer}
                    className="p-4 rounded-full text-slate-400 hover:bg-slate-800/50 hover:text-white transition-all border border-transparent hover:border-slate-700"
                >
                    <RotateCcw className="w-6 h-6" />
                </button>

                <button
                    onClick={toggleTimer}
                    className={cn(
                        "p-6 rounded-full transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 flex items-center justify-center",
                        isActive
                            ? "bg-slate-800 text-white border border-slate-700"
                            : "bg-white text-slate-950"
                    )}
                >
                    {isActive ? (
                        <Pause className="w-8 h-8 fill-current" />
                    ) : (
                        <Play className="w-8 h-8 fill-current ml-1" />
                    )}
                </button>
            </div>
        </div>
    );
}

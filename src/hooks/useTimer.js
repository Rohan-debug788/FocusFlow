import { useState, useEffect, useCallback } from 'react';

const DEFAULT_MODES = {
    FOCUS: { id: 'focus', label: 'Focus', minutes: 25, color: 'text-blue-500', ringColor: 'stroke-blue-500' },
    SHORT_BREAK: { id: 'short-break', label: 'Short Break', minutes: 5, color: 'text-green-500', ringColor: 'stroke-green-500' },
    LONG_BREAK: { id: 'long-break', label: 'Long Break', minutes: 15, color: 'text-purple-500', ringColor: 'stroke-purple-500' },
};

export const TIMER_MODES = DEFAULT_MODES; // Keep for backward compatibility if needed, but prefer state

export function useTimer() {
    // Initialize modes from localStorage or defaults
    const [timerModes, setTimerModes] = useState(() => {
        const saved = localStorage.getItem('focus-flow-modes');
        return saved ? JSON.parse(saved) : DEFAULT_MODES;
    });

    const [autoStartBreaks, setAutoStartBreaks] = useState(() => {
        return JSON.parse(localStorage.getItem('focus-flow-autostart') || 'false');
    });

    const [mode, setMode] = useState('FOCUS');
    const [timeLeft, setTimeLeft] = useState(timerModes.FOCUS.minutes * 60);
    const [isActive, setIsActive] = useState(false);

    // Persist settings whenever they change
    useEffect(() => {
        localStorage.setItem('focus-flow-modes', JSON.stringify(timerModes));
    }, [timerModes]);

    useEffect(() => {
        localStorage.setItem('focus-flow-autostart', JSON.stringify(autoStartBreaks));
    }, [autoStartBreaks]);

    const updateModeDuration = (modeKey, minutes) => {
        const val = parseInt(minutes);
        if (isNaN(val) || val < 1) return; // Or allow empty string for typing? 
        // Better to allow the input to change but only update state if valid?
        // Actually, if I return early, the input won't update if it's controlled.
        // I need to allow the state to hold the raw value or handle it in the component.
        // But timerModes holds the actual config.

        // Let's just clamp it or default to 1 if invalid, but that makes typing hard.
        // A better approach for the input in Settings.jsx is to have local state for the input and commit on blur/enter.
        // But for now, let's just ensure we don't set NaN.

        setTimerModes(prev => ({
            ...prev,
            [modeKey]: { ...prev[modeKey], minutes: val }
        }));

        if (mode === modeKey && !isActive) {
            setTimeLeft(val * 60);
        }
    };

    const resetTimer = useCallback((newMode = mode) => {
        setIsActive(false);
        setTimeLeft(timerModes[newMode].minutes * 60);
    }, [mode, timerModes]);

    const switchMode = (newMode) => {
        setMode(newMode);
        resetTimer(newMode);
    };

    const toggleTimer = () => {
        setIsActive(!isActive);
    };

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prevTime) => prevTime - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            if (mode === 'FOCUS') {
                const history = JSON.parse(localStorage.getItem('focus-flow-history') || '[]');
                const newSession = {
                    date: new Date().toISOString(),
                    duration: timerModes.FOCUS.minutes,
                };
                localStorage.setItem('focus-flow-history', JSON.stringify([...history, newSession]));

                if (autoStartBreaks) {
                    switchMode('SHORT_BREAK');
                    setIsActive(true);
                }
            } else {
                // Break finished
                if (autoStartBreaks) {
                    switchMode('FOCUS');
                    setIsActive(true);
                }
            }
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft, mode, timerModes, autoStartBreaks]);

    const progress = 100 - (timeLeft / (timerModes[mode].minutes * 60)) * 100;

    return {
        mode,
        timeLeft,
        isActive,
        progress,
        switchMode,
        toggleTimer,
        resetTimer,
        currentModeConfig: timerModes[mode],
        timerModes,
        updateModeDuration,
        autoStartBreaks,
        setAutoStartBreaks
    };
}

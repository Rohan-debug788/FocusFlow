import React, { createContext, useContext } from 'react';
import { useTimer as useTimerHook } from '../hooks/useTimer';

const TimerContext = createContext(null);

export function TimerProvider({ children }) {
    const timer = useTimerHook();
    return (
        <TimerContext.Provider value={timer}>
            {children}
        </TimerContext.Provider>
    );
}

export function useTimerContext() {
    const context = useContext(TimerContext);
    if (!context) {
        throw new Error('useTimerContext must be used within a TimerProvider');
    }
    return context;
}

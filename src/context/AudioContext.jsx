import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Zap, CloudRain, Wind, Radio, Heart, Activity, Waves, Flame, Trees, Music, Moon, Sun, Brain } from 'lucide-react';

const AudioContext = createContext(null);

export const SOUNDS = [
    { id: 'white', label: 'White Noise', icon: Zap, color: 'text-slate-400', bg: 'bg-slate-400/10' },
    { id: 'pink', label: 'Pink Noise', icon: CloudRain, color: 'text-pink-400', bg: 'bg-pink-400/10' },
    { id: 'brown', label: 'Brown Noise', icon: Wind, color: 'text-amber-700', bg: 'bg-amber-700/10' },
    { id: 'rain', label: 'Soft Rain', icon: CloudRain, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { id: 'ocean', label: 'Ocean Waves', icon: Waves, color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
    { id: 'wind', label: 'Windy Day', icon: Wind, color: 'text-slate-300', bg: 'bg-slate-300/10' },
];

export const FREQUENCIES = [
    { id: '432', label: '432 Hz', subLabel: 'Miracle Tone', icon: Radio, color: 'text-indigo-400', freq: 432, type: 'pure' },
    { id: '528', label: '528 Hz', subLabel: 'Love Frequency', icon: Heart, color: 'text-rose-400', freq: 528, type: 'pure' },
    { id: '40', label: '40 Hz', subLabel: 'Gamma Focus', icon: Activity, color: 'text-emerald-400', freq: 40, type: 'pure' },
    { id: 'beta', label: '14 Hz', subLabel: 'Beta Focus', icon: Brain, color: 'text-blue-500', freq: 14, carrier: 200, type: 'iso' },
    { id: 'alpha', label: '10 Hz', subLabel: 'Alpha Flow', icon: Brain, color: 'text-purple-500', freq: 10, carrier: 200, type: 'iso' },
    { id: 'theta', label: '6 Hz', subLabel: 'Theta Creative', icon: Moon, color: 'text-indigo-500', freq: 6, carrier: 200, type: 'iso' },
];

export const MUSIC = [
    { id: 'deep-space', label: 'Deep Space', subLabel: 'Low Drone', icon: Moon, color: 'text-violet-400', bg: 'bg-violet-400/10' },
    { id: 'om-drone', label: 'Om Chant', subLabel: 'Meditative', icon: Sun, color: 'text-orange-400', bg: 'bg-orange-400/10' },
    { id: 'zen-pad', label: 'Zen Pad', subLabel: 'Relaxing', icon: Trees, color: 'text-green-400', bg: 'bg-green-400/10' },
    { id: 'serenity', label: 'Serenity', subLabel: 'Calm Flow', icon: Heart, color: 'text-pink-300', bg: 'bg-pink-300/10' },
    { id: 'cosmic', label: 'Cosmic', subLabel: 'Ethereal', icon: Activity, color: 'text-cyan-300', bg: 'bg-cyan-300/10' },
    { id: 'focus-flow', label: 'Focus Flow', subLabel: 'Steady', icon: Zap, color: 'text-yellow-300', bg: 'bg-yellow-300/10' },
];

export function AudioProvider({ children }) {
    const [activeSound, setActiveSound] = useState(null);
    const [volume, setVolume] = useState(0.5);
    const audioContextRef = useRef(null);
    const sourceRef = useRef(null);
    const gainNodeRef = useRef(null);

    useEffect(() => {
        return () => {
            stopSound();
            if (audioContextRef.current) {
                audioContextRef.current.close();
            }
        };
    }, []);

    useEffect(() => {
        if (gainNodeRef.current) {
            gainNodeRef.current.gain.value = volume;
        }
    }, [volume]);

    const createNoiseBuffer = (ctx, type) => {
        const bufferSize = 2 * ctx.sampleRate;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = buffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            if (type === 'white' || type === 'wind') {
                output[i] = white;
            } else if (type === 'pink' || type === 'rain' || type === 'ocean') {
                const b = [0, 0, 0, 0, 0, 0, 0];
                b[0] = 0.99886 * b[0] + white * 0.0555179;
                b[1] = 0.99332 * b[1] + white * 0.0750759;
                b[2] = 0.96900 * b[2] + white * 0.1538520;
                b[3] = 0.86650 * b[3] + white * 0.3104856;
                b[4] = 0.55000 * b[4] + white * 0.5329522;
                b[5] = -0.7616 * b[5] - white * 0.0168980;
                output[i] = (b[0] + b[1] + b[2] + b[3] + b[4] + b[5] + white * 0.5362) * 0.11;
            } else if (type === 'brown') {
                const lastOut = i > 0 ? output[i - 1] : 0;
                output[i] = (lastOut + (0.02 * white)) / 1.02;
                output[i] *= 3.5;
            }
        }
        return buffer;
    };

    const playSound = (id) => {
        if (activeSound === id) {
            stopSound();
            setActiveSound(null);
            return;
        }

        stopSound();

        if (!audioContextRef.current) {
            audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
        }

        const ctx = audioContextRef.current;
        const gainNode = ctx.createGain();
        gainNode.gain.value = volume;
        gainNode.connect(ctx.destination);
        gainNodeRef.current = gainNode;

        const soundConfig = SOUNDS.find(s => s.id === id);
        const freqConfig = FREQUENCIES.find(f => f.id === id);
        const musicConfig = MUSIC.find(m => m.id === id);

        if (soundConfig) {
            const buffer = createNoiseBuffer(ctx, id);
            const source = ctx.createBufferSource();
            source.buffer = buffer;
            source.loop = true;

            if (id === 'rain') {
                const filter = ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.value = 800;
                source.connect(filter);
                filter.connect(gainNode);
            } else if (id === 'ocean') {
                const filter = ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.value = 400;

                const lfo = ctx.createOscillator();
                lfo.type = 'sine';
                lfo.frequency.value = 0.1; // Slow waves
                const lfoGain = ctx.createGain();
                lfoGain.gain.value = 300; // Modulate filter freq
                lfo.connect(lfoGain);
                lfoGain.connect(filter.frequency);
                lfo.start();

                source.connect(filter);
                filter.connect(gainNode);
                sourceRef.current = { stop: () => { source.stop(); lfo.stop(); } };
                source.start();
                setActiveSound(id);
                return;
            } else if (id === 'wind') {
                const filter = ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.value = 400;
                filter.Q.value = 1;

                const lfo = ctx.createOscillator();
                lfo.type = 'sine';
                lfo.frequency.value = 0.2;
                const lfoGain = ctx.createGain();
                lfoGain.gain.value = 200;
                lfo.connect(lfoGain);
                lfoGain.connect(filter.frequency);
                lfo.start();

                source.connect(filter);
                filter.connect(gainNode);
                sourceRef.current = { stop: () => { source.stop(); lfo.stop(); } };
                source.start();
                setActiveSound(id);
                return;
            } else {
                source.connect(gainNode);
            }

            source.start();
            sourceRef.current = source;

        } else if (freqConfig) {
            const osc = ctx.createOscillator();
            osc.type = 'sine';

            if (freqConfig.type === 'pure') {
                osc.frequency.setValueAtTime(freqConfig.freq, ctx.currentTime);
                osc.connect(gainNode);
                osc.start();
                sourceRef.current = osc;
            } else if (freqConfig.type === 'iso') {
                // Isochronic tone: Carrier freq modulated by beat freq
                osc.frequency.setValueAtTime(freqConfig.carrier, ctx.currentTime);

                const lfo = ctx.createOscillator();
                lfo.type = 'square'; // Sharp on/off for isochronic
                lfo.frequency.setValueAtTime(freqConfig.freq, ctx.currentTime);

                const lfoGain = ctx.createGain();
                lfoGain.gain.value = 1; // Full modulation

                // We need a gain node for the oscillator to be modulated
                const oscGain = ctx.createGain();
                oscGain.gain.value = 0; // Start silent, LFO opens it

                osc.connect(oscGain);
                oscGain.connect(gainNode);

                lfo.connect(oscGain.gain);

                osc.start();
                lfo.start();
                sourceRef.current = { stop: () => { osc.stop(); lfo.stop(); } };
            }

        } else if (musicConfig) {
            // Ambient Drones
            const osc1 = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            const osc3 = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();
            filter.connect(gainNode);

            if (id === 'deep-space') {
                osc1.type = 'sawtooth'; osc1.frequency.value = 50;
                osc2.type = 'sine'; osc2.frequency.value = 51; // Detune
                filter.type = 'lowpass'; filter.frequency.value = 200;
            } else if (id === 'om-drone') {
                osc1.type = 'sine'; osc1.frequency.value = 136.1; // Om freq
                osc2.type = 'sine'; osc2.frequency.value = 136.1 * 1.5; // Fifth
                osc3.type = 'sine'; osc3.frequency.value = 136.1 * 2; // Octave
                filter.type = 'lowpass'; filter.frequency.value = 1000;
            } else if (id === 'zen-pad') {
                osc1.type = 'triangle'; osc1.frequency.value = 200;
                osc2.type = 'triangle'; osc2.frequency.value = 202;
                filter.type = 'lowpass'; filter.frequency.value = 600;
            } else if (id === 'serenity') {
                osc1.type = 'sine'; osc1.frequency.value = 300;
                osc2.type = 'sine'; osc2.frequency.value = 375; // Major 3rd
                filter.type = 'lowpass'; filter.frequency.value = 2000;
            } else if (id === 'cosmic') {
                osc1.type = 'sawtooth'; osc1.frequency.value = 100;
                osc2.type = 'sine'; osc2.frequency.value = 300;
                filter.type = 'bandpass'; filter.frequency.value = 500;
            } else if (id === 'focus-flow') {
                osc1.type = 'square'; osc1.frequency.value = 100;
                filter.type = 'lowpass'; filter.frequency.value = 300;
            }

            osc1.connect(filter);
            osc2.connect(filter);
            if (id === 'om-drone') osc3.connect(filter);

            osc1.start();
            osc2.start();
            if (id === 'om-drone') osc3.start();

            sourceRef.current = { stop: () => { osc1.stop(); osc2.stop(); if (id === 'om-drone') osc3.stop(); } };
        }

        setActiveSound(id);
    };

    const stopSound = () => {
        if (sourceRef.current) {
            sourceRef.current.stop();
            sourceRef.current = null;
        }
    };

    return (
        <AudioContext.Provider value={{ activeSound, volume, setVolume, playSound, stopSound }}>
            {children}
        </AudioContext.Provider>
    );
}

export function useAudioContext() {
    const context = useContext(AudioContext);
    if (!context) {
        throw new Error('useAudioContext must be used within an AudioProvider');
    }
    return context;
}

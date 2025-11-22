import React from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { useAudioContext, SOUNDS, FREQUENCIES, MUSIC } from '../context/AudioContext';
import { cn } from '../lib/utils';

export function AmbientPlayer() {
    const { activeSound, volume, setVolume, playSound, stopSound } = useAudioContext();

    const SoundCard = ({ item }) => {
        const isActive = activeSound === item.id;
        const Icon = item.icon;

        return (
            <button
                onClick={() => playSound(item.id)}
                className={cn(
                    "relative flex flex-col items-center justify-center p-6 rounded-2xl transition-all duration-300 border group text-center h-full",
                    isActive
                        ? "bg-slate-800 border-purple-500/50 shadow-lg shadow-purple-500/10"
                        : "bg-slate-900/50 border-slate-800 hover:bg-slate-800 hover:border-slate-700"
                )}
            >
                <div className={cn(
                    "p-4 rounded-full mb-4 transition-all duration-300",
                    isActive ? "bg-purple-500/20 scale-110" : "bg-slate-800 group-hover:scale-110",
                    item.bg || "bg-slate-800"
                )}>
                    <Icon className={cn(
                        "w-8 h-8 transition-colors duration-300",
                        isActive ? "text-purple-400" : item.color
                    )} />
                </div>
                <h3 className={cn(
                    "font-medium text-lg mb-1 transition-colors",
                    isActive ? "text-white" : "text-slate-300"
                )}>
                    {item.label}
                </h3>
                {item.subLabel && (
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                        {item.subLabel}
                    </p>
                )}

                {isActive && (
                    <div className="absolute top-3 right-3">
                        <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                    </div>
                )}
            </button>
        );
    };

    return (
        <div className="max-w-6xl mx-auto h-full overflow-y-auto pb-24 px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4 sticky top-0 bg-slate-950/80 backdrop-blur-md py-4 z-10">
                <div>
                    <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">Ambient Soundscapes</h2>
                    <p className="text-slate-400">Immersive audio for deep focus and relaxation</p>
                </div>

                <div className="flex items-center gap-4 bg-slate-900/80 p-3 rounded-xl border border-slate-800 backdrop-blur-sm shadow-lg">
                    <button
                        onClick={() => setVolume(v => Math.max(0, v - 0.1))}
                        className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                    >
                        <VolumeX className="w-5 h-5" />
                    </button>
                    <div className="w-32 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-150"
                            style={{ width: `${volume * 100}%` }}
                        />
                    </div>
                    <button
                        onClick={() => setVolume(v => Math.min(1, v + 0.1))}
                        className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                    >
                        <Volume2 className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div className="space-y-12">
                <section>
                    <h3 className="text-xl font-semibold text-slate-200 mb-6 flex items-center gap-3">
                        <span className="w-1.5 h-6 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span>
                        Nature & Noise
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {SOUNDS.map(sound => (
                            <SoundCard key={sound.id} item={sound} />
                        ))}
                    </div>
                </section>

                <section>
                    <h3 className="text-xl font-semibold text-slate-200 mb-6 flex items-center gap-3">
                        <span className="w-1.5 h-6 bg-purple-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]"></span>
                        Brainwave Frequencies
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {FREQUENCIES.map(freq => (
                            <SoundCard key={freq.id} item={freq} />
                        ))}
                    </div>
                </section>

                <section>
                    <h3 className="text-xl font-semibold text-slate-200 mb-6 flex items-center gap-3">
                        <span className="w-1.5 h-6 bg-violet-500 rounded-full shadow-[0_0_10px_rgba(139,92,246,0.5)]"></span>
                        Ambient Music
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {MUSIC.map(track => (
                            <SoundCard key={track.id} item={track} />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}

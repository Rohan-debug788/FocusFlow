import React from 'react';
import { LayoutDashboard, Timer, ListTodo, Music, BarChart3, Settings as SettingsIcon } from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
    { icon: Timer, label: 'Focus', id: 'focus' },
    { icon: ListTodo, label: 'Tasks', id: 'tasks' },
    { icon: Music, label: 'Ambient', id: 'ambient' },
    { icon: BarChart3, label: 'Analytics', id: 'analytics' },
];

import { useInstallPrompt } from '../hooks/useInstallPrompt';
import { Download } from 'lucide-react';

export function Sidebar({ activeTab, setActiveTab, isOpen, onClose }) {
    const { isInstallable, promptToInstall } = useInstallPrompt();

    return (
        <aside className={cn(
            "fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-screen transition-transform duration-300 lg:translate-x-0",
            isOpen ? "translate-x-0" : "-translate-x-full"
        )}>
            <div className="p-6 flex items-center justify-between lg:justify-start gap-3">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <LayoutDashboard className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                        FocusFlow
                    </span>
                </div>
                {/* Mobile Close Button */}
                <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-white">
                    <SettingsIcon className="w-6 h-6 rotate-45" />
                </button>
            </div>

            <nav className="flex-1 px-3 py-6 space-y-2">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={cn(
                            "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                            activeTab === item.id
                                ? "bg-blue-600/10 text-blue-400"
                                : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
                        )}
                    >
                        {activeTab === item.id && (
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-full" />
                        )}
                        <item.icon className={cn("w-6 h-6", activeTab === item.id ? "text-blue-400" : "group-hover:text-slate-100")} />
                        <span className="font-medium">{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-800 space-y-2">
                {isInstallable && (
                    <button
                        onClick={promptToInstall}
                        className="w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-emerald-400 hover:bg-emerald-500/10 hover:text-emerald-300"
                    >
                        <Download className="w-6 h-6" />
                        <span className="font-medium">Install App</span>
                    </button>
                )}
                <button
                    onClick={() => setActiveTab('settings')}
                    className={cn(
                        "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all",
                        activeTab === 'settings'
                            ? "bg-blue-600/10 text-blue-400"
                            : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
                    )}
                >
                    <SettingsIcon className="w-6 h-6" />
                    <span className="font-medium">Settings</span>
                </button>
            </div>
        </aside>
    );
}

import React, { useState, useEffect } from 'react';
import { Bell, Moon, Shield, User, Edit2, Check, X } from 'lucide-react';
import { useTimerContext } from '../context/TimerContext';
import { useSettingsContext } from '../context/SettingsContext';
import { cn } from '../lib/utils';

const TimerInput = ({ value, onCommit }) => {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleCommit = () => {
    onCommit(localValue);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.target.blur(); // Triggers onBlur
    }
  };

  return (
    <input
      type="number"
      min="1"
      max="60"
      value={localValue}
      onChange={(e) => setLocalValue(e.target.value)}
      onBlur={handleCommit}
      onKeyDown={handleKeyDown}
      className="w-16 bg-slate-800 border border-slate-700 rounded px-2 py-1 text-center text-white focus:outline-none focus:border-purple-500"
    />
  );
};

export function SettingsPage() {
  const { timerModes, updateModeDuration, autoStartBreaks, setAutoStartBreaks } = useTimerContext();
  const { profileName, setProfileName, notificationsEnabled, setNotificationsEnabled, clearAllData } = useSettingsContext();

  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(profileName);

  useEffect(() => {
    setTempName(profileName);
  }, [profileName]);

  const handleSaveName = () => {
    if (tempName.trim()) {
      setProfileName(tempName);
    } else {
      setTempName(profileName); // Revert if empty
    }
    setIsEditingName(false);
  };

  const handleNameKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveName();
    } else if (e.key === 'Escape') {
      setTempName(profileName);
      setIsEditingName(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto h-full overflow-y-auto pb-8">
      <h2 className="text-3xl font-bold mb-8">Settings</h2>

      <div className="space-y-6">
        {/* Account Settings */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-blue-500/10 rounded-full text-blue-400">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Account</h3>
              <p className="text-slate-400 text-sm">Manage your profile and preferences</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 hover:bg-slate-800/50 rounded-lg transition-colors">
              <span className="text-slate-300">Profile Name</span>
              {isEditingName ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    onKeyDown={handleNameKeyDown}
                    className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-sm text-white focus:outline-none focus:border-blue-500"
                    autoFocus
                  />
                  <button onClick={handleSaveName} className="p-1 hover:text-green-400"><Check className="w-4 h-4" /></button>
                  <button onClick={() => { setTempName(profileName); setIsEditingName(false); }} className="p-1 hover:text-red-400"><X className="w-4 h-4" /></button>
                </div>
              ) : (
                <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setIsEditingName(true)}>
                  <span className="text-slate-500 group-hover:text-slate-300 transition-colors">{profileName}</span>
                  <Edit2 className="w-3 h-3 text-slate-600 group-hover:text-slate-400 transition-colors" />
                </div>
              )}
            </div>
            <div
              className="flex justify-between items-center p-3 hover:bg-slate-800/50 rounded-lg transition-colors cursor-pointer"
              onClick={() => setNotificationsEnabled(!notificationsEnabled)}
              title="This is a placeholder setting. No emails are actually sent."
            >
              <div className="flex flex-col">
                <span className="text-slate-300">Email Notifications</span>
                <span className="text-xs text-slate-500">Coming soon</span>
              </div>
              <span className={cn("text-sm font-medium", notificationsEnabled ? "text-green-400" : "text-slate-500")}>
                {notificationsEnabled ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>
        </div>

        {/* Timer Settings */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-purple-500/10 rounded-full text-purple-400">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Timer Settings</h3>
              <p className="text-slate-400 text-sm">Customize your focus sessions</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 hover:bg-slate-800/50 rounded-lg transition-colors">
              <span className="text-slate-300">Focus Duration (min)</span>
              <TimerInput
                value={timerModes.FOCUS.minutes}
                onCommit={(val) => updateModeDuration('FOCUS', val)}
              />
            </div>
            <div className="flex justify-between items-center p-3 hover:bg-slate-800/50 rounded-lg transition-colors">
              <span className="text-slate-300">Short Break (min)</span>
              <TimerInput
                value={timerModes.SHORT_BREAK.minutes}
                onCommit={(val) => updateModeDuration('SHORT_BREAK', val)}
              />
            </div>
            <div
              className="flex justify-between items-center p-3 hover:bg-slate-800/50 rounded-lg transition-colors cursor-pointer"
              onClick={() => setAutoStartBreaks(!autoStartBreaks)}
            >
              <span className="text-slate-300">Auto-start Breaks</span>
              <div className={cn("w-10 h-6 rounded-full relative transition-colors", autoStartBreaks ? "bg-purple-500" : "bg-slate-700")}>
                <div className={cn("absolute top-1 w-4 h-4 bg-white rounded-full transition-all", autoStartBreaks ? "left-5" : "left-1")} />
              </div>
            </div>
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-green-500/10 rounded-full text-green-400">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Privacy</h3>
              <p className="text-slate-400 text-sm">Data and storage controls</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 hover:bg-slate-800/50 rounded-lg transition-colors">
              <span className="text-slate-300">Clear Local Data</span>
              <button
                onClick={clearAllData}
                className="px-4 py-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg text-sm font-medium transition-colors"
              >
                Clear Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

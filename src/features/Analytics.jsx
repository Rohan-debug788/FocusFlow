import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { format, subDays, startOfDay, isSameDay, parseISO } from 'date-fns';

export function Analytics() {
    const data = useMemo(() => {
        const history = JSON.parse(localStorage.getItem('focus-flow-history') || '[]');
        const last7Days = Array.from({ length: 7 }, (_, i) => {
            const date = subDays(new Date(), 6 - i);
            return {
                date: date,
                label: format(date, 'EEE'),
                minutes: 0,
            };
        });

        history.forEach(session => {
            const sessionDate = parseISO(session.date);
            const dayStat = last7Days.find(d => isSameDay(d.date, sessionDate));
            if (dayStat) {
                dayStat.minutes += session.duration;
            }
        });

        return last7Days;
    }, []);

    const totalMinutes = data.reduce((acc, curr) => acc + curr.minutes, 0);
    const totalHours = (totalMinutes / 60).toFixed(1);

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h2 className="text-3xl font-bold mb-2">Productivity Analytics</h2>
                <p className="text-slate-400">Track your focus sessions over the last 7 days.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                    <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Total Focus Time</h3>
                    <p className="text-4xl font-bold text-white">{totalHours} <span className="text-lg text-slate-500 font-normal">hrs</span></p>
                </div>
                <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                    <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Sessions Completed</h3>
                    <p className="text-4xl font-bold text-white">
                        {JSON.parse(localStorage.getItem('focus-flow-history') || '[]').length}
                    </p>
                </div>
                <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                    <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Daily Average</h3>
                    <p className="text-4xl font-bold text-white">{(totalMinutes / 7).toFixed(0)} <span className="text-lg text-slate-500 font-normal">min</span></p>
                </div>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <XAxis
                            dataKey="label"
                            stroke="#64748b"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            stroke="#64748b"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `${value}m`}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                            cursor={{ fill: '#334155', opacity: 0.2 }}
                        />
                        <Bar dataKey="minutes" radius={[4, 4, 0, 0]}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.minutes > 0 ? '#3b82f6' : '#334155'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

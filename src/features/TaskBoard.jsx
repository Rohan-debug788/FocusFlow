import React, { useState } from 'react';
import { Plus, X, ChevronRight, ChevronLeft, MoreHorizontal } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import { cn } from '../lib/utils';

const COLUMNS = [
    { id: 'todo', label: 'To Do', color: 'bg-blue-500/10 border-blue-500/20 text-blue-400' },
    { id: 'in-progress', label: 'In Progress', color: 'bg-purple-500/10 border-purple-500/20 text-purple-400' },
    { id: 'done', label: 'Done', color: 'bg-green-500/10 border-green-500/20 text-green-400' },
];

export function TaskBoardPage() {
    const { tasks, addTask, updateTaskStatus, deleteTask, getTasksByStatus } = useTasks();
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [isAdding, setIsAdding] = useState(false);

    const handleAddTask = (e) => {
        e.preventDefault();
        if (newTaskTitle.trim()) {
            addTask(newTaskTitle.trim());
            setNewTaskTitle('');
            setIsAdding(false);
        }
    };

    return (
        <div className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold">Task Board</h2>
                <button
                    onClick={() => setIsAdding(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all shadow-lg shadow-blue-500/20"
                >
                    <Plus className="w-4 h-4" />
                    <span>New Task</span>
                </button>
            </div>

            {isAdding && (
                <form onSubmit={handleAddTask} className="mb-8 animate-in fade-in slide-in-from-top-4">
                    <div className="flex gap-2">
                        <input
                            autoFocus
                            type="text"
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                            placeholder="What needs to be done?"
                            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                        />
                        <button
                            type="submit"
                            className="px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl transition-all"
                        >
                            Add
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsAdding(false)}
                            className="px-4 py-3 text-slate-400 hover:text-slate-200 transition-all"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full overflow-y-auto lg:overflow-hidden pb-20 lg:pb-4">
                {COLUMNS.map((column) => (
                    <div key={column.id} className="flex flex-col min-w-full lg:min-w-[300px]">
                        <div className={cn("flex items-center justify-between p-3 rounded-xl mb-4 border", column.color)}>
                            <span className="font-semibold">{column.label}</span>
                            <span className="text-xs font-mono opacity-70 bg-black/20 px-2 py-0.5 rounded-md">
                                {getTasksByStatus(column.id).length}
                            </span>
                        </div>

                        <div className="flex-1 space-y-3">
                            {getTasksByStatus(column.id).map((task) => (
                                <div
                                    key={task.id}
                                    className="group bg-slate-900/50 border border-slate-800 hover:border-slate-700 p-4 rounded-xl transition-all hover:shadow-lg hover:shadow-black/20 relative"
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <p className="font-medium text-slate-200 leading-snug">{task.title}</p>
                                        <button
                                            onClick={() => deleteTask(task.id)}
                                            className="text-slate-600 hover:text-red-400 transition-colors opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800/50">
                                        <span className="text-xs text-slate-500 font-mono">
                                            {new Date(task.createdAt).toLocaleDateString()}
                                        </span>

                                        <div className="flex gap-1">
                                            {column.id !== 'todo' && (
                                                <button
                                                    onClick={() => updateTaskStatus(task.id, column.id === 'done' ? 'in-progress' : 'todo')}
                                                    className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-slate-300 transition-colors"
                                                    title="Move Back"
                                                >
                                                    <ChevronLeft className="w-4 h-4" />
                                                </button>
                                            )}
                                            {column.id !== 'done' && (
                                                <button
                                                    onClick={() => updateTaskStatus(task.id, column.id === 'todo' ? 'in-progress' : 'done')}
                                                    className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-slate-300 transition-colors"
                                                    title="Move Forward"
                                                >
                                                    <ChevronRight className="w-4 h-4" />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {getTasksByStatus(column.id).length === 0 && (
                                <div className="text-center py-12 border-2 border-dashed border-slate-800/50 rounded-xl">
                                    <p className="text-slate-600 text-sm">No tasks</p>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

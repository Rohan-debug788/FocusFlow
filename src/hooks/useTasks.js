import { useState, useEffect } from 'react';

const INITIAL_TASKS = [
    { id: '1', title: 'Welcome to FocusFlow', status: 'todo', createdAt: Date.now() },
    { id: '2', title: 'Try the Focus Timer', status: 'in-progress', createdAt: Date.now() },
    { id: '3', title: 'Customize Ambient Sounds', status: 'done', createdAt: Date.now() },
];

export function useTasks() {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('focus-flow-tasks');
        return saved ? JSON.parse(saved) : INITIAL_TASKS;
    });

    useEffect(() => {
        localStorage.setItem('focus-flow-tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (title) => {
        const newTask = {
            id: Date.now().toString(),
            title,
            status: 'todo',
            createdAt: Date.now(),
        };
        setTasks([...tasks, newTask]);
    };

    const updateTaskStatus = (id, newStatus) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    const getTasksByStatus = (status) => tasks.filter(t => t.status === status);

    return {
        tasks,
        addTask,
        updateTaskStatus,
        deleteTask,
        getTasksByStatus,
    };
}

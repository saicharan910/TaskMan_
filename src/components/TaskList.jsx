import React, { useState } from 'react';

export default function TaskList({ tasks, updateTask, deleteTask }) {
    const [editingId, setEditingId] = useState(null);
    const [tempText, setTempText] = useState("");

    const saveUpdate = (task) => {
        updateTask({ ...task, text: tempText }, task.id);
        setEditingId(null);
    };

    return (
        <ul className="task-list">
            {tasks.map((task) => (
                <li key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
                    <div className="task-content">
                        {editingId === task.id ? (
                            <input
                                value={tempText}
                                onChange={(e) => setTempText(e.target.value)}
                                className="edit-input"
                                autoFocus
                            />
                        ) : (
                                <h3 style={{ textDecoration: task.completed ? 'line-through' : 'none', color: 'var(--text-primary)' }}>
                                {task.text}
                            </h3>
                        )}

                        <div className="meta-row">
                            <span className="pill">Priority: {task.priority}</span>
                            <span className="pill">Category: {task.category}</span>
                            {task.deadline && <span className="pill deadline">📅 {task.deadline}</span>}
                        </div>

                        <div className="status-container">
                            <b>Status:</b> {task.completed ? "100% - Done" : "Pending"}
                            <div className="mini-progress-bg">
                                <div
                                    className="mini-progress-fill"
                                    style={{ width: task.completed ? '100%' : '10%' }}
                                ></div>
                            </div>
                        </div>
                    </div>

                    <div className="action-buttons">
                        <button onClick={() => updateTask({ ...task, completed: !task.completed }, task.id)}>
                            {task.completed ? "Undo" : "Complete"}
                        </button>

                        {editingId === task.id ? (
                            <button onClick={() => saveUpdate(task)}>Save</button>
                        ) : (
                            <button onClick={() => {
                                setEditingId(task.id);
                                setTempText(task.text);
                            }}>
                                Update
                            </button>
                        )}

                        <button onClick={() => deleteTask(task.id)} className="text-btn">
                            Delete
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
}
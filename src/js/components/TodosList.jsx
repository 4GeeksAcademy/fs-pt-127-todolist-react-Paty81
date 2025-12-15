import React from "react";

const TodosList = ({ tasks, deleteTask }) => {
    return (
        <ul className="list-group mt-3">
            {tasks.map((task) => (
                <li 
                    key={task.id} 
                    className="list-group-item d-flex justify-content-between align-items-center task-item"
                >
                    <span>{task.text}</span>
                    <button 
                        className="btn btn-sm delete-btn"
                        onClick={() => deleteTask(task.id)}
                    >
                        x
                    </button>
                </li>
            ))}
        </ul>
    );
};

export default TodosList;

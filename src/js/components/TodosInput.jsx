import React from "react";

const TodosInput = ({ inputValue, handleChange, addTask }) => {
    
    const handleKeyDown = (event) => {
        if (event.key === "Enter") {
            addTask();
        }
    };

    return (
        <input 
            type="text"
            className="form-control"
            placeholder="No tasks, add tasks"
            value={inputValue}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
        />
    );
};

export default TodosInput;
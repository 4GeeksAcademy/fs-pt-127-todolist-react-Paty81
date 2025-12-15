import React, { useState } from "react";
import TodosInput from "./TodosInput";
import TodosList from "./TodosList";

const Home = () => {
    // Estados
    const [tasks, setTasks] = useState([]);
    const [inputValue, setInputValue] = useState("");

    //Funcion para escribir el input
    const handleChange = (event) => {
        setInputValue(event.target.value);
    };

    // Función para agregar tarea
    const addTask = () => {
        if (inputValue.trim() === "") {
            return;
        }
        const newTask = {
            id: Date.now(),
            text: inputValue
        };
        setTasks([...tasks, newTask]);
        setInputValue("");
    };

    // Función para eliminar tarea
    const deleteTask = (id) => {
        const filteredTasks = tasks.filter((task) => task.id !== id);
        setTasks(filteredTasks);
    };

    return (
        <div className="container mt-5" style={{maxWidth: '600px'}}>
            <h1 className="text-center todos-title">toDos</h1>
            
            <TodosInput 
                inputValue={inputValue}
                handleChange={handleChange}
                addTask={addTask}
            />
            
            <TodosList 
                tasks={tasks}
                deleteTask={deleteTask}
            />
            
            <p className="text-muted mt-2">
                {tasks.length} {tasks.length === 1 ? "item" : "items"} left
            </p>
        </div>
    );
};

export default Home;
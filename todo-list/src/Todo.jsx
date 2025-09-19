import React, { useState } from 'react'
import "./Todo.css"
const Todo = () => {
    const [input, setInput] = useState("")
    const [todos, setTodos] = useState([])
    const [editMode, setEditMode] = useState(false)
    const [editId, setEditId] = useState(null)
    const [editValue, setEditValue] = useState("")

    const addTodo = () => {
        if (input.trim() !== "") {
            const newTodo = {
                id: new Date().getTime(),
                value: input
            };
            setTodos([...todos, newTodo]);
            setInput("")
        }
    }
    const deleteTodo = (id) => {
        const updateTodo = todos.filter((todo) => todo.id !== id)
        setTodos(updateTodo)
    }
    const editTodo = (id, value) => {
        setEditMode(true)
        setEditId(id)
        setEditValue(value)
    }
    const updateTodo = () => {
        const newTodo = todos.map((todo) => {
            if (todo.id === editId) { return { ...todo, value: editValue }; }
            return todo;
        })
        
        setTodos(newTodo)
        setEditMode(false)
        setEditId(null)
        setEditValue("")
        

    }
    return (
        <div className='container'>
            <h1>Todo</h1>
            <input type='text' value={input} onChange={(e) => setInput(e.target.value)} />
            {
                editMode ? (
                    <div>
                        <input
                            type='text'
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)} />
                            
                        <button onClick={updateTodo}>Update</button>
                    </div>
                ) : (<button onClick={addTodo}>Add</button>)
            }
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>{todo.value}
                    <div>
                        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                        <button onClick={() => editTodo(todo.id, todo.value)}>Edit</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}
export default Todo
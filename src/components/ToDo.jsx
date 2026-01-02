import React, { useState } from 'react'
import { IoIosRemoveCircle } from "react-icons/io";
import { FaEdit } from "react-icons/fa";
import { FaCheck } from "react-icons/fa";

function ToDo({ todo, onRemoveTodo, onUpdateTodo }) {
    const [editable, setEditable] = useState(false);
    const [newTodo, setNewTodo] = useState(todo.content);

    const removeTodo = () => {
        onRemoveTodo(todo.id);
    }

    const updateTodo = () => {
        const request = {
            id: todo.id,
            content: newTodo
        }
        onUpdateTodo(request);
        setEditable(false);
    }

    return (
        <div className='todo'>
            <div className='todo-text'>
                {
                    editable ? <input value={newTodo} onChange={(e) => setNewTodo(e.target.value)} className='todo-input' type="text" /> : todo.content
                }
            </div>
            <div className='todo-icons'>
                <IoIosRemoveCircle className='todo-icon' onClick={removeTodo} />
                {
                    editable ? <FaCheck className='todo-icon' onClick={updateTodo} /> : <FaEdit className='todo-icon' onClick={() => setEditable(true)} />
                }
            </div>
        </div>
    )
}

export default ToDo
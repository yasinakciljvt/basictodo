import React, { useState } from 'react'

function ToDoCreate({ onCreateTodo }) {
    const [todo, setTodo] = useState('');

    const clearInput = () => {
        setTodo('');
    }

    const createTodo = () => {
        if (!todo) return;

        const request = {
            id: Math.floor(Math.random() * 99999999),
            content: todo
        }
        onCreateTodo(request);
        clearInput();
    }

    return (
        <div className='todo-create'>
            <input value={todo} onChange={(e) => setTodo(e.target.value)} className='todo-input' type="text" placeholder='ToDo giriniz:' />
            <button onClick={createTodo} className='todo-create-button'>ToDo Oluştur</button>
        </div>
    )
}

export default ToDoCreate
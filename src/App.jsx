import React, { useState } from 'react';
import './App.css'; // Import the CSS file here!

const App = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Buy groceries', completed: true },
    { id: 2, text: 'Finish coding challenge', completed: false },
    { id: 3, text: 'Call mom', completed: false },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState(false);

  const addTodo = () => {
    if (inputValue.trim() === '') {
      setError(true);
      return;
    }
    setTodos([...todos, { id: Date.now(), text: inputValue, completed: false }]);
    setInputValue('');
    setError(false);
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div className="container">
      <h1 className="title">Todo List</h1>

      <div className="todo-wrapper">
        <div className="input-group">
          <input
            className="todo-input"
            placeholder="Add new todo..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button className="add-btn" onClick={addTodo}>Add</button>
        </div>

        {error && <div className="error-msg">Input cannot be empty!</div>}

        <h2 className="list-title">My Todos</h2>
        
        <div className="todo-list">
          {todos.map(todo => (
            <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <div className="todo-content">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo.id)}
                />
                <span className={`todo-text ${todo.completed ? 'done' : ''}`}>
                  {todo.text}
                </span>
              </div>
              <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
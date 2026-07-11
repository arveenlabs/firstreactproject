import { useState, useEffect } from 'react';
import './App.css';

const FILTERS = ['All', 'Active', 'Completed'];

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem('todos');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('All');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
    setInput('');
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id) => {
    const text = editText.trim();
    if (text) {
      setTodos(todos.map(t => t.id === id ? { ...t, text } : t));
    }
    setEditingId(null);
  };

  const handleEditKey = (e, id) => {
    if (e.key === 'Enter') saveEdit(id);
    if (e.key === 'Escape') setEditingId(null);
  };

  const clearCompleted = () => {
    setTodos(todos.filter(t => !t.completed));
  };

  const toggleAll = () => {
    const allDone = todos.every(t => t.completed);
    setTodos(todos.map(t => ({ ...t, completed: !allDone })));
  };

  const filtered = todos.filter(t => {
    if (filter === 'Active') return !t.completed;
    if (filter === 'Completed') return t.completed;
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">todos</h1>

        <div className="card">
          <form className="input-row" onSubmit={addTodo}>
            {todos.length > 0 && (
              <button
                type="button"
                className={`toggle-all ${todos.every(t => t.completed) ? 'active' : ''}`}
                onClick={toggleAll}
                title="Mark all complete"
              >
                ❯
              </button>
            )}
            <input
              className="new-todo"
              placeholder="What needs to be done?"
              value={input}
              onChange={e => setInput(e.target.value)}
              autoFocus
            />
          </form>

          {filtered.length > 0 && (
            <ul className="todo-list">
              {filtered.map(todo => (
                <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                  <input
                    type="checkbox"
                    className="todo-check"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  {editingId === todo.id ? (
                    <input
                      className="edit-input"
                      value={editText}
                      onChange={e => setEditText(e.target.value)}
                      onBlur={() => saveEdit(todo.id)}
                      onKeyDown={e => handleEditKey(e, todo.id)}
                      autoFocus
                    />
                  ) : (
                    <span
                      className="todo-text"
                      onDoubleClick={() => startEdit(todo)}
                    >
                      {todo.text}
                    </span>
                  )}
                  <button
                    className="delete-btn"
                    onClick={() => deleteTodo(todo.id)}
                    title="Delete"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}

          {todos.length > 0 && (
            <div className="footer">
              <span className="count">
                {activeCount} {activeCount === 1 ? 'item' : 'items'} left
              </span>
              <div className="filters">
                {FILTERS.map(f => (
                  <button
                    key={f}
                    className={`filter-btn ${filter === f ? 'active' : ''}`}
                    onClick={() => setFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
              {completedCount > 0 && (
                <button className="clear-btn" onClick={clearCompleted}>
                  Clear completed
                </button>
              )}
            </div>
          )}
        </div>

        {todos.length === 0 && (
          <p className="hint">Add your first task above ↑</p>
        )}
      </div>
    </div>
  );
}

export default App;

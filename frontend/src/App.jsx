import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchTodos = async () => {
    try {
      setError('')
      const response = await fetch('/api/todos')

      if (!response.ok) {
        throw new Error('Could not load todos')
      }

      const data = await response.json()
      setTodos(data)
    } catch (fetchError) {
      setError(fetchError.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  const addTodo = async (event) => {
    event.preventDefault()
    const cleanTitle = title.trim()

    if (!cleanTitle) {
      return
    }

    try {
      setError('')
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: cleanTitle }),
      })

      if (!response.ok) {
        throw new Error('Could not create todo')
      }

      setTitle('')
      fetchTodos()
    } catch (createError) {
      setError(createError.message)
    }
  }

  const toggleTodo = async (id) => {
    try {
      setError('')
      const response = await fetch(`/api/todos/${id}/toggle`, {
        method: 'PATCH',
      })

      if (!response.ok) {
        throw new Error('Could not update todo')
      }

      fetchTodos()
    } catch (toggleError) {
      setError(toggleError.message)
    }
  }

  const deleteTodo = async (id) => {
    try {
      setError('')
      const response = await fetch(`/api/todos/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Could not delete todo')
      }

      fetchTodos()
    } catch (deleteError) {
      setError(deleteError.message)
    }
  }

  return (
    <main className="page">
      <section className="card">
        <h1>Todo Manager</h1>
        <p className="subtitle">React + Node.js + MongoDB</p>

        <form onSubmit={addTodo} className="todo-form">
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Add a new task"
          />
          <button type="submit">Add</button>
        </form>

        {error && <p className="error">{error}</p>}

        {loading ? (
          <p className="status">Loading todos...</p>
        ) : todos.length === 0 ? (
          <p className="status">No tasks yet. Add your first task.</p>
        ) : (
          <ul className="todo-list">
            {todos.map((todo) => (
              <li key={todo._id}>
                <button
                  type="button"
                  className={`toggle ${todo.completed ? 'done' : ''}`}
                  onClick={() => toggleTodo(todo._id)}
                >
                  {todo.completed ? 'Done' : 'Pending'}
                </button>
                <span className={todo.completed ? 'completed' : ''}>{todo.title}</span>
                <button
                  type="button"
                  className="danger"
                  onClick={() => deleteTodo(todo._id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App

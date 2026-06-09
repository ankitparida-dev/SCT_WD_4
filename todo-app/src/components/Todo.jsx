import React, { useState, useEffect } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import '../styles/Todo.css'

const Todo = () => {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos')
    return savedTodos ? JSON.parse(savedTodos) : []
  })
  const [inputValue, setInputValue] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editValue, setEditValue] = useState('')
  const [filter, setFilter] = useState('all')
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [priority, setPriority] = useState('medium')
  const [category, setCategory] = useState('personal')
  const [searchTerm, setSearchTerm] = useState('')

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  // Add new task
  const addTodo = () => {
    if (inputValue.trim()) {
      const newTodo = {
        id: Date.now(),
        text: inputValue,
        completed: false,
        createdAt: new Date().toISOString(),
        dueDate: selectedDate,
        priority: priority,
        category: category,
      }
      setTodos([...todos, newTodo])
      setInputValue('')
      setSelectedDate(new Date())
      setPriority('medium')
      setCategory('personal')
    }
  }

  // Delete task
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // Toggle complete status
  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  // Start editing
  const startEdit = (id, text) => {
    setEditingId(id)
    setEditValue(text)
  }

  // Save edited task
  const saveEdit = (id) => {
    if (editValue.trim()) {
      setTodos(todos.map(todo =>
        todo.id === id ? { ...todo, text: editValue } : todo
      ))
      setEditingId(null)
      setEditValue('')
    }
  }

  // Update task date
  const updateDueDate = (id, date) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, dueDate: date } : todo
    ))
  }

  // Update task priority
  const updatePriority = (id, newPriority) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, priority: newPriority } : todo
    ))
  }

  // Filter tasks
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  }).filter(todo =>
    todo.text.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Sort tasks (priority order)
  const priorityOrder = { high: 1, medium: 2, low: 3 }
  const sortedTodos = [...filteredTodos].sort((a, b) => 
    priorityOrder[a.priority] - priorityOrder[b.priority]
  )

  // Statistics
  const totalTasks = todos.length
  const completedTasks = todos.filter(t => t.completed).length
  const activeTasks = totalTasks - completedTasks
  const completionPercentage = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100

  return (
    <div className="todo-container">
      <div className="todo-background">
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
        <div className="bg-shape shape-3"></div>
      </div>

      <div className="todo-card">
        <div className="todo-header">
          <h1>
            <i className="fas fa-tasks"></i> 
            Task Manager
            <span className="header-badge">Pro</span>
          </h1>
          <p>Organize your tasks, stay productive!</p>
        </div>

        {/* Statistics Dashboard */}
        <div className="stats-dashboard">
          <div className="stat-card">
            <i className="fas fa-list-check"></i>
            <div className="stat-info">
              <span className="stat-value">{totalTasks}</span>
              <span className="stat-label">Total Tasks</span>
            </div>
          </div>
          <div className="stat-card">
            <i className="fas fa-check-circle"></i>
            <div className="stat-info">
              <span className="stat-value">{completedTasks}</span>
              <span className="stat-label">Completed</span>
            </div>
          </div>
          <div className="stat-card">
            <i className="fas fa-clock"></i>
            <div className="stat-info">
              <span className="stat-value">{activeTasks}</span>
              <span className="stat-label">Active</span>
            </div>
          </div>
          <div className="stat-card">
            <i className="fas fa-chart-line"></i>
            <div className="stat-info">
              <span className="stat-value">{Math.round(completionPercentage)}%</span>
              <span className="stat-label">Progress</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${completionPercentage}%` }}></div>
        </div>

        {/* Add Task Section */}
        <div className="add-task-section">
          <input
            type="text"
            className="task-input"
            placeholder="What needs to be done?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          />
          
          <div className="task-options">
            <div className="date-picker-wrapper">
              <i className="fas fa-calendar-alt"></i>
              <DatePicker
                selected={selectedDate}
                onChange={(date) => setSelectedDate(date)}
                showTimeSelect
                dateFormat="MMM d, yyyy h:mm aa"
                placeholderText="Set due date"
                className="date-picker"
              />
            </div>
            
            <select className="priority-select" value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="high">🔴 High Priority</option>
              <option value="medium">🟡 Medium Priority</option>
              <option value="low">🟢 Low Priority</option>
            </select>
            
            <select className="category-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="personal">👤 Personal</option>
              <option value="work">💼 Work</option>
              <option value="shopping">🛒 Shopping</option>
              <option value="health">🏃 Health</option>
            </select>
            
            <button className="add-btn" onClick={addTodo}>
              <i className="fas fa-plus"></i> Add Task
            </button>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="filter-section">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="filter-buttons">
            <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
              All
            </button>
            <button className={`filter-btn ${filter === 'active' ? 'active' : ''}`} onClick={() => setFilter('active')}>
              Active
            </button>
            <button className={`filter-btn ${filter === 'completed' ? 'active' : ''}`} onClick={() => setFilter('completed')}>
              Completed
            </button>
          </div>
        </div>

        {/* Tasks List */}
        <div className="tasks-list">
          {sortedTodos.length === 0 ? (
            <div className="empty-state">
              <i className="fas fa-clipboard-list"></i>
              <h3>No tasks yet!</h3>
              <p>Add your first task using the form above</p>
            </div>
          ) : (
            sortedTodos.map(todo => (
              <div key={todo.id} className={`task-item ${todo.completed ? 'completed' : ''} priority-${todo.priority}`}>
                <div className="task-checkbox">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                  />
                  <span className="checkmark"></span>
                </div>
                
                <div className="task-content">
                  {editingId === todo.id ? (
                    <div className="edit-container">
                      <input
                        type="text"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && saveEdit(todo.id)}
                        className="edit-input"
                        autoFocus
                      />
                      <button className="save-btn" onClick={() => saveEdit(todo.id)}>
                        <i className="fas fa-save"></i>
                      </button>
                      <button className="cancel-btn" onClick={() => setEditingId(null)}>
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  ) : (
                    <>
                      <span className="task-text">{todo.text}</span>
                      <div className="task-meta">
                        <span className={`priority-badge ${todo.priority}`}>
                          {todo.priority === 'high' && '🔴 High'}
                          {todo.priority === 'medium' && '🟡 Medium'}
                          {todo.priority === 'low' && '🟢 Low'}
                        </span>
                        <span className="category-badge">
                          {todo.category === 'personal' && '👤 Personal'}
                          {todo.category === 'work' && '💼 Work'}
                          {todo.category === 'shopping' && '🛒 Shopping'}
                          {todo.category === 'health' && '🏃 Health'}
                        </span>
                        <span className="date-badge">
                          <i className="fas fa-calendar"></i>
                          {new Date(todo.dueDate).toLocaleDateString()}
                        </span>
                        <span className="time-badge">
                          <i className="fas fa-clock"></i>
                          {new Date(todo.dueDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </>
                  )}
                </div>
                
                <div className="task-actions">
                  {!editingId === todo.id && (
                    <>
                      <div className="date-edit-wrapper">
                        <DatePicker
                          selected={new Date(todo.dueDate)}
                          onChange={(date) => updateDueDate(todo.id, date)}
                          showTimeSelect
                          dateFormat="MMM d, yyyy h:mm aa"
                          customInput={<button className="action-btn date-btn"><i className="fas fa-calendar-edit"></i></button>}
                        />
                      </div>
                      <select 
                        className="priority-edit" 
                        value={todo.priority}
                        onChange={(e) => updatePriority(todo.id, e.target.value)}
                      >
                        <option value="high">🔴 High</option>
                        <option value="medium">🟡 Medium</option>
                        <option value="low">🟢 Low</option>
                      </select>
                      <button className="action-btn edit-btn" onClick={() => startEdit(todo.id, todo.text)}>
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="action-btn delete-btn" onClick={() => deleteTodo(todo.id)}>
                        <i className="fas fa-trash-alt"></i>
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="todo-footer">
          <span>{activeTasks} tasks remaining</span>
          <button className="clear-completed" onClick={() => setTodos(todos.filter(t => !t.completed))}>
            Clear Completed
          </button>
        </div>
      </div>
    </div>
  )
}

export default Todo
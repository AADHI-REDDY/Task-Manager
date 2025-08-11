import React, { useState, useEffect } from 'react'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import Header from './components/Header'
import OnlineStatus from './components/OnlineStatus'
import { useOnlineStatus } from './hooks/useOnlineStatus'
import { useDarkMode } from './hooks/useDarkMode'
import { getTasks, addTask, updateTask, deleteTask } from './utils/localStorage'
import { syncTaskToServer } from './utils/api'

function App() {
  const [tasks, setTasks] = useState([])
  const [editingTask, setEditingTask] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const isOnline = useOnlineStatus()
  const [isDarkMode, toggleDarkMode] = useDarkMode()

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = getTasks()
    setTasks(savedTasks)
  }, [])

  // Handle adding a new task
  const handleAddTask = async (taskData) => {
    const newTask = {
      id: Date.now().toString(),
      ...taskData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // Add to localStorage
    addTask(newTask)
    setTasks(prev => [...prev, newTask])

    // Sync to server if online
    if (isOnline) {
      try {
        await syncTaskToServer(newTask, 'create')
      } catch (error) {
        console.log('Failed to sync task to server:', error)
      }
    }

    setShowForm(false)
  }

  // Handle updating an existing task
  const handleUpdateTask = async (taskData) => {
    const updatedTask = {
      ...editingTask,
      ...taskData,
      updatedAt: new Date().toISOString()
    }

    // Update in localStorage
    updateTask(updatedTask)
    setTasks(prev => prev.map(task => 
      task.id === updatedTask.id ? updatedTask : task
    ))

    // Sync to server if online
    if (isOnline) {
      try {
        await syncTaskToServer(updatedTask, 'update')
      } catch (error) {
        console.log('Failed to sync task to server:', error)
      }
    }

    setEditingTask(null)
    setShowForm(false)
  }

  // Handle deleting a task
  const handleDeleteTask = async (taskId) => {
    // Remove from localStorage
    deleteTask(taskId)
    setTasks(prev => prev.filter(task => task.id !== taskId))

    // Sync to server if online
    if (isOnline) {
      try {
        await syncTaskToServer({ id: taskId }, 'delete')
      } catch (error) {
        console.log('Failed to sync task deletion to server:', error)
      }
    }
  }

  // Handle editing a task
  const handleEditTask = (task) => {
    setEditingTask(task)
    setShowForm(true)
  }

  // Handle canceling form
  const handleCancelForm = () => {
    setEditingTask(null)
    setShowForm(false)
  }

  return (
    <div className={`min-h-screen transition-all duration-300 ${
      isDarkMode 
        ? 'dark bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
    }`}>
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-20 ${
          isDarkMode ? 'bg-purple-500' : 'bg-blue-400'
        } blur-3xl animate-pulse`}></div>
        <div className={`absolute -bottom-40 -left-40 w-80 h-80 rounded-full opacity-20 ${
          isDarkMode ? 'bg-blue-500' : 'bg-purple-400'
        } blur-3xl animate-pulse`} style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-4xl animate-fade-in">
        <Header 
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
          onAddTask={() => setShowForm(true)}
        />
        
        <OnlineStatus isOnline={isOnline} />
        
        {showForm && (
          <TaskForm
            task={editingTask}
            onSubmit={editingTask ? handleUpdateTask : handleAddTask}
            onCancel={handleCancelForm}
          />
        )}
        
        <TaskList
          tasks={tasks}
          onEditTask={handleEditTask}
          onDeleteTask={handleDeleteTask}
        />
      </div>
    </div>
  )
}

export default App

// LocalStorage utility functions for task management

const TASKS_KEY = 'offline-task-manager-tasks'

/**
 * Get all tasks from localStorage
 * @returns {Array} Array of task objects
 */
export const getTasks = () => {
  try {
    const tasks = localStorage.getItem(TASKS_KEY)
    return tasks ? JSON.parse(tasks) : []
  } catch (error) {
    console.error('Error getting tasks from localStorage:', error)
    return []
  }
}

/**
 * Add a new task to localStorage
 * @param {Object} task - Task object to add
 */
export const addTask = (task) => {
  try {
    const tasks = getTasks()
    const updatedTasks = [...tasks, task]
    localStorage.setItem(TASKS_KEY, JSON.stringify(updatedTasks))
  } catch (error) {
    console.error('Error adding task to localStorage:', error)
  }
}

/**
 * Update an existing task in localStorage
 * @param {Object} updatedTask - Updated task object
 */
export const updateTask = (updatedTask) => {
  try {
    const tasks = getTasks()
    const updatedTasks = tasks.map(task => 
      task.id === updatedTask.id ? updatedTask : task
    )
    localStorage.setItem(TASKS_KEY, JSON.stringify(updatedTasks))
  } catch (error) {
    console.error('Error updating task in localStorage:', error)
  }
}

/**
 * Delete a task from localStorage
 * @param {string} taskId - ID of the task to delete
 */
export const deleteTask = (taskId) => {
  try {
    const tasks = getTasks()
    const updatedTasks = tasks.filter(task => task.id !== taskId)
    localStorage.setItem(TASKS_KEY, JSON.stringify(updatedTasks))
  } catch (error) {
    console.error('Error deleting task from localStorage:', error)
  }
}

/**
 * Clear all tasks from localStorage
 */
export const clearAllTasks = () => {
  try {
    localStorage.removeItem(TASKS_KEY)
  } catch (error) {
    console.error('Error clearing tasks from localStorage:', error)
  }
}

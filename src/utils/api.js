// API utility functions for syncing tasks to a mock server

const API_BASE_URL = 'https://jsonplaceholder.typicode.com/posts'

/**
 * Sync a task to the server (mock API)
 * @param {Object} task - Task object to sync
 * @param {string} operation - Operation type: 'create', 'update', or 'delete'
 */
export const syncTaskToServer = async (task, operation) => {
  try {
    let response
    
    switch (operation) {
      case 'create':
        response = await fetch(API_BASE_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            title: task.title,
            body: JSON.stringify(task),
            userId: 1
          })
        })
        break
        
      case 'update':
        response = await fetch(`${API_BASE_URL}/${task.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            id: task.id,
            title: task.title,
            body: JSON.stringify(task),
            userId: 1
          })
        })
        break
        
      case 'delete':
        response = await fetch(`${API_BASE_URL}/${task.id}`, {
          method: 'DELETE'
        })
        break
        
      default:
        throw new Error(`Unknown operation: ${operation}`)
    }
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    console.log(`Task ${operation} synced to server:`, data)
    return data
    
  } catch (error) {
    console.error(`Error syncing task ${operation} to server:`, error)
    throw error
  }
}

/**
 * Fetch all tasks from the server (for potential sync scenarios)
 */
export const fetchTasksFromServer = async () => {
  try {
    const response = await fetch(API_BASE_URL)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    console.log('Tasks fetched from server:', data)
    return data
    
  } catch (error) {
    console.error('Error fetching tasks from server:', error)
    throw error
  }
}

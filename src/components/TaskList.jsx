import React from 'react'
import TaskItem from './TaskItem'
import { CheckSquare, Sparkles, TrendingUp } from 'lucide-react'

/**
 * Task list component that displays all tasks
 */
const TaskList = ({ tasks, onEditTask, onDeleteTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 animate-fade-in">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
          <CheckSquare className="relative w-24 h-24 text-gray-300 dark:text-gray-600 mx-auto mb-6" />
        </div>
        <h3 className="text-2xl font-bold text-gray-500 dark:text-gray-400 mb-3">
          No tasks yet
        </h3>
        <p className="text-gray-400 dark:text-gray-500 mb-6 max-w-md mx-auto">
          Create your first task to get started on your productivity journey
        </p>
        <div className="flex items-center justify-center space-x-2 text-purple-500">
          <Sparkles className="w-5 h-5" />
          <span className="text-sm font-medium">Click "Add Task" to begin</span>
          <Sparkles className="w-5 h-5" />
        </div>
      </div>
    )
  }

  // Sort tasks by priority (high -> medium -> low) and then by due date
  const sortedTasks = [...tasks].sort((a, b) => {
    const priorityOrder = { high: 3, medium: 2, low: 1 }
    
    // First sort by priority
    const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority]
    if (priorityDiff !== 0) return priorityDiff
    
    // Then sort by due date (earliest first)
    if (a.dueDate && b.dueDate) {
      return new Date(a.dueDate) - new Date(b.dueDate)
    }
    if (a.dueDate && !b.dueDate) return -1
    if (!a.dueDate && b.dueDate) return 1
    
    // Finally sort by creation date (newest first)
    return new Date(b.createdAt) - new Date(a.createdAt)
  })

  // Task statistics
  const highPriorityCount = tasks.filter(task => task.priority === 'high').length
  const mediumPriorityCount = tasks.filter(task => task.priority === 'medium').length
  const lowPriorityCount = tasks.filter(task => task.priority === 'low').length
  const overdueTasks = tasks.filter(task => 
    task.dueDate && new Date(task.dueDate) < new Date().setHours(0, 0, 0, 0)
  ).length

  return (
    <div className="space-y-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
      {/* Task Statistics */}
      <div className="card p-6 card-hover">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Your Tasks
          </h2>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              {tasks.length}
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {highPriorityCount}
            </div>
            <div className="text-sm text-red-600 dark:text-red-400 font-medium">
              High Priority
            </div>
          </div>
          
          <div className="text-center p-3 rounded-xl bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-100 dark:border-yellow-800">
            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
              {mediumPriorityCount}
            </div>
            <div className="text-sm text-yellow-600 dark:text-yellow-400 font-medium">
              Medium Priority
            </div>
          </div>
          
          <div className="text-center p-3 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {lowPriorityCount}
            </div>
            <div className="text-sm text-green-600 dark:text-green-400 font-medium">
              Low Priority
            </div>
          </div>
          
          <div className="text-center p-3 rounded-xl bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
              {overdueTasks}
            </div>
            <div className="text-sm text-orange-600 dark:text-orange-400 font-medium">
              Overdue
            </div>
          </div>
        </div>
      </div>
      
      {/* Task List */}
      <div className="space-y-4">
        {sortedTasks.map((task, index) => (
          <div 
            key={task.id} 
            className="animate-slide-up"
            style={{ animationDelay: `${0.1 * (index + 1)}s` }}
          >
            <TaskItem
              task={task}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default TaskList

import React, { useState } from 'react'
import { Edit2, Trash2, Calendar, AlertCircle, Clock, Star } from 'lucide-react'
import ConfirmDialog from './ConfirmDialog'

/**
 * Individual task item component
 */
const TaskItem = ({ task, onEdit, onDelete }) => {
  const { title, description, dueDate, priority, createdAt } = task
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  // Priority styling
  const getPriorityConfig = (priority) => {
    switch (priority) {
      case 'high':
        return {
          color: 'text-red-600 dark:text-red-400',
          bg: 'bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20',
          border: 'border-red-200 dark:border-red-800',
          label: 'High Priority',
          icon: '🔥',
          glow: 'shadow-red-100 dark:shadow-red-900/20'
        }
      case 'medium':
        return {
          color: 'text-yellow-600 dark:text-yellow-400',
          bg: 'bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20',
          border: 'border-yellow-200 dark:border-yellow-800',
          label: 'Medium Priority',
          icon: '⚡',
          glow: 'shadow-yellow-100 dark:shadow-yellow-900/20'
        }
      case 'low':
        return {
          color: 'text-green-600 dark:text-green-400',
          bg: 'bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20',
          border: 'border-green-200 dark:border-green-800',
          label: 'Low Priority',
          icon: '🌱',
          glow: 'shadow-green-100 dark:shadow-green-900/20'
        }
      default:
        return {
          color: 'text-gray-600 dark:text-gray-400',
          bg: 'bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-900/20 dark:to-slate-900/20',
          border: 'border-gray-200 dark:border-gray-800',
          label: 'Medium Priority',
          icon: '📋',
          glow: 'shadow-gray-100 dark:shadow-gray-900/20'
        }
    }
  }

  const priorityConfig = getPriorityConfig(priority)

  // Check if task is overdue
  const isOverdue = dueDate && new Date(dueDate) < new Date().setHours(0, 0, 0, 0)

  // Format dates
  const formatDate = (dateString) => {
    if (!dateString) return null
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const handleEdit = () => {
    onEdit(task)
  }

  const handleDelete = () => {
    setShowDeleteConfirm(true)
  }

  const handleConfirmDelete = () => {
    onDelete(task.id)
    setShowDeleteConfirm(false)
  }

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false)
  }

  return (
    <>
      <div className={`card p-6 card-hover animate-slide-up ${priorityConfig.glow} relative overflow-hidden group`}>
      {/* Priority indicator line */}
      <div className={`absolute top-0 left-0 w-full h-1 ${
        priority === 'high' ? 'bg-gradient-to-r from-red-500 to-pink-500' :
        priority === 'medium' ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
        'bg-gradient-to-r from-green-500 to-emerald-500'
      }`}></div>

      {/* Background decoration */}
      <div className="absolute top-4 right-4 text-6xl opacity-5 group-hover:opacity-10 transition-opacity duration-300">
        {priorityConfig.icon}
      </div>

      <div className="flex items-start justify-between relative z-10">
        <div className="flex-1 min-w-0">
          {/* Task Title */}
          <div className="flex items-center space-x-3 mb-3">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
              {title}
            </h3>
            
            {/* Priority Badge */}
            <div className={`flex items-center space-x-1 px-3 py-1 text-xs font-bold rounded-full ${priorityConfig.bg} ${priorityConfig.color} ${priorityConfig.border} border shadow-sm`}>
              <Star className="w-3 h-3" />
              <span>{priorityConfig.label}</span>
            </div>
          </div>

          {/* Task Description */}
          {description && (
            <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              {description}
            </p>
          )}

          {/* Task Metadata */}
          <div className="flex flex-wrap items-center gap-4 text-sm">
            {/* Due Date */}
            {dueDate && (
              <div className={`flex items-center space-x-2 px-3 py-1 rounded-lg ${
                isOverdue 
                  ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800' 
                  : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
              }`}>
                <Calendar className="w-4 h-4" />
                <span className="font-medium">Due: {formatDate(dueDate)}</span>
                {isOverdue && <AlertCircle className="w-4 h-4 animate-pulse" />}
              </div>
            )}
            
            {/* Created Date */}
            <div className="flex items-center space-x-2 px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700">
              <Clock className="w-4 h-4" />
              <span>Created: {formatDate(createdAt)}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 ml-6">
          <button
            onClick={handleEdit}
            className="p-3 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-all duration-200 transform hover:scale-110 group/edit"
            aria-label="Edit task"
          >
            <Edit2 className="w-5 h-5 group-hover/edit:rotate-12 transition-transform duration-200" />
          </button>
          
          <button
            onClick={handleDelete}
            className="p-3 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-xl transition-all duration-200 transform hover:scale-110 group/delete"
            aria-label="Delete task"
          >
            <Trash2 className="w-5 h-5 group-hover/delete:rotate-12 transition-transform duration-200" />
          </button>
        </div>
      </div>
    </div>

    <ConfirmDialog
      isOpen={showDeleteConfirm}
      title="Delete Task"
      message={`Are you sure you want to delete "${title}"? This action cannot be undone.`}
      onConfirm={handleConfirmDelete}
      onCancel={handleCancelDelete}
    />
    </>
  )
}

export default TaskItem

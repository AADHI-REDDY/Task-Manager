import React from 'react'
import { Moon, Sun, Plus, Sparkles, CheckSquare } from 'lucide-react'

/**
 * Header component with app title, dark mode toggle, and add task button
 */
const Header = ({ isDarkMode, toggleDarkMode, onAddTask }) => {
  return (
    <header className="mb-12 animate-slide-up">
      <div className="card p-8 mb-6 card-hover">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-75"></div>
              <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-2xl">
                <CheckSquare className="w-8 h-8 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                Task Manager
              </h1>
              <div className="flex items-center space-x-2 mt-1">
                <Sparkles className="w-4 h-4 text-purple-500" />
                <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
                  Aadhi's Task Manager
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="relative p-3 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 transform hover:scale-110 group"
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <div className="relative z-10">
                {isDarkMode ? (
                  <Sun className="w-5 h-5 text-yellow-500 group-hover:rotate-180 transition-transform duration-300" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-600 group-hover:-rotate-12 transition-transform duration-300" />
                )}
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-200"></div>
            </button>
            
            {/* Add Task Button */}
            <button
              onClick={onAddTask}
              className="btn-primary flex items-center space-x-2 group"
            >
              <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-200" />
              <span>Add Task</span>
            </button>


          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
          <p className="text-gray-600 dark:text-gray-400 font-medium">
            Manage your tasks offline and sync when online
          </p>
        </div>
      </div>
    </header>
  )
}

export default Header

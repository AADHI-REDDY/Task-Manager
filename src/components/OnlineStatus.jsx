import React from 'react'
import { Wifi, WifiOff, Cloud, HardDrive } from 'lucide-react'

/**
 * Online/Offline status indicator component
 */
const OnlineStatus = ({ isOnline }) => {
  return (
    <div className={`mb-8 animate-slide-up`} style={{ animationDelay: '0.1s' }}>
      <div className={`card p-4 card-hover relative overflow-hidden ${
        isOnline 
          ? 'bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-800' 
          : 'bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border-red-200 dark:border-red-800'
      }`}>
        {/* Background decoration */}
        <div className={`absolute top-0 right-0 w-32 h-32 opacity-10 ${
          isOnline ? 'text-green-500' : 'text-red-500'
        }`}>
          {isOnline ? (
            <Cloud className="w-full h-full transform rotate-12" />
          ) : (
            <HardDrive className="w-full h-full transform rotate-12" />
          )}
        </div>

        <div className="relative z-10 flex items-center space-x-4">
          {/* Status Icon */}
          <div className={`p-2 rounded-xl ${
            isOnline 
              ? 'bg-green-100 dark:bg-green-800/50' 
              : 'bg-red-100 dark:bg-red-800/50'
          }`}>
            {isOnline ? (
              <Wifi className={`w-6 h-6 ${
                isOnline ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              } animate-pulse`} />
            ) : (
              <WifiOff className={`w-6 h-6 ${
                isOnline ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`} />
            )}
          </div>

          {/* Status Content */}
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <span className={`font-semibold text-lg ${
                isOnline 
                  ? 'text-green-800 dark:text-green-300' 
                  : 'text-red-800 dark:text-red-300'
              }`}>
                {isOnline ? 'Online' : 'Offline'}
              </span>
              <div className={`w-2 h-2 rounded-full ${
                isOnline ? 'bg-green-500 animate-pulse' : 'bg-red-500'
              }`}></div>
            </div>
            
            <p className={`text-sm font-medium ${
              isOnline 
                ? 'text-green-600 dark:text-green-400' 
                : 'text-red-600 dark:text-red-400'
            }`}>
              {isOnline 
                ? '🌐 Tasks will sync to server automatically' 
                : '💾 Tasks saved locally only'
              }
            </p>
          </div>

          {/* Status Badge */}
          <div className={`px-3 py-1 rounded-full text-xs font-bold ${
            isOnline 
              ? 'bg-green-500 text-white' 
              : 'bg-red-500 text-white'
          }`}>
            {isOnline ? 'SYNCED' : 'LOCAL'}
          </div>
        </div>
      </div>
    </div>
  )
}

export default OnlineStatus

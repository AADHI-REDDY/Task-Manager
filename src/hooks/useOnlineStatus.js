import { useState, useEffect } from 'react'

/**
 * Custom hook to track online/offline status
 * @returns {boolean} Current online status
 */
export const useOnlineStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine)

  useEffect(() => {
    // Handle online status change
    const handleOnline = () => {
      setIsOnline(true)
      console.log('App is now online')
    }

    const handleOffline = () => {
      setIsOnline(false)
      console.log('App is now offline')
    }

    // Add event listeners
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    // Cleanup event listeners on component unmount
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  return isOnline
}

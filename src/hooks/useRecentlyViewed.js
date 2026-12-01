import { useCallback, useEffect, useState } from 'react'
import { useAuth } from './useAuth.js'
import {
  subscribeToRecent,
  saveRecentlyViewed,
  clearRecentlyViewed,
} from '../services/recent.js'

export function useRecentlyViewed() {
  const { user } = useAuth()
  const [recent, setRecent] = useState([])

  useEffect(() => {
    if (!user) {
      setRecent([])
      return
    }
    const unsubscribe = subscribeToRecent(
      user.uid,
      (items) => setRecent(items),
      (err) => console.error('Failed to load recently viewed:', err),
    )
    return unsubscribe
  }, [user])

  const addViewed = useCallback(
    async (item, vendor) => {
      if (!user) return
      await saveRecentlyViewed(user.uid, item, vendor)
    },
    [user],
  )

  const clearViewed = useCallback(async () => {
    if (!user) return
    await clearRecentlyViewed(user.uid)
  }, [user])

  return { recent, addViewed, clearViewed }
}

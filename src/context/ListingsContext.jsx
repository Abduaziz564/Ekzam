import { createContext, useContext, useEffect, useState } from 'react'
import { seedListings } from '../data/listings'

const ListingsContext = createContext(null)

const LISTINGS_KEY = 'uyoldi_listings'

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function ListingsProvider({ children }) {
  const [listings, setListings] = useState(() => load(LISTINGS_KEY, seedListings))

  useEffect(() => {
    localStorage.setItem(LISTINGS_KEY, JSON.stringify(listings))
  }, [listings])

  const addListing = (data) => {
    const listing = {
      id: `l-${Date.now()}`,
      status: 'pending',
      views: 0,
      createdAt: new Date().toISOString(),
      ...data,
    }
    setListings((prev) => [listing, ...prev])
    return listing
  }

  const deleteListing = (id) => {
    setListings((prev) => prev.filter((item) => item.id !== id))
  }

  const setStatus = (id, status) => {
    setListings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item)),
    )
  }

  const incrementViews = (id) => {
    setListings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, views: (item.views || 0) + 1 } : item)),
    )
  }

  const getListing = (id) => listings.find((item) => item.id === id)

  const value = {
    listings,
    addListing,
    deleteListing,
    setStatus,
    incrementViews,
    getListing,
  }

  return <ListingsContext.Provider value={value}>{children}</ListingsContext.Provider>
}

export function useListings() {
  const context = useContext(ListingsContext)
  if (!context) throw new Error('useListings must be used inside ListingsProvider')
  return context
}

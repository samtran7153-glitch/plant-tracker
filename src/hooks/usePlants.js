import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'plant-tracker-data'

function loadPlants() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {
    console.error('Failed to load plants:', e)
  }
  return []
}

function savePlants(plants) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plants))
  } catch (e) {
    console.error('Failed to save plants:', e)
  }
}

export function usePlants() {
  const [plants, setPlants] = useState(loadPlants)

  useEffect(() => {
    savePlants(plants)
  }, [plants])

  const addPlant = useCallback((plant) => {
    const newPlant = {
      ...plant,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    setPlants((prev) => [...prev, newPlant])
    return newPlant
  }, [])

  const updatePlant = useCallback((id, updates) => {
    setPlants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    )
  }, [])

  const deletePlant = useCallback((id) => {
    setPlants((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const addPhoto = useCallback((plantId, dataUrl, entry = {}) => {
    setPlants((prev) =>
      prev.map((p) =>
        p.id === plantId
          ? {
              ...p,
              photos: [
                ...(p.photos || []),
                {
                  id: crypto.randomUUID(),
                  dataUrl,
                  date: entry.date || new Date().toISOString(),
                  note: entry.note || '',
                },
              ],
            }
          : p
      )
    )
  }, [])

  const removePhoto = useCallback((plantId, photoId) => {
    setPlants((prev) =>
      prev.map((p) =>
        p.id === plantId
          ? { ...p, photos: (p.photos || []).filter((ph) => ph.id !== photoId) }
          : p
      )
    )
  }, [])

  const markWatered = useCallback((id) => {
    updatePlant(id, { lastWatered: new Date().toISOString() })
  }, [updatePlant])

  const markFertilized = useCallback((id) => {
    updatePlant(id, { lastFertilized: new Date().toISOString() })
  }, [updatePlant])

  return {
    plants,
    addPlant,
    updatePlant,
    deletePlant,
    addPhoto,
    removePhoto,
    markWatered,
    markFertilized,
  }
}

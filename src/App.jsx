import { useState, useEffect, useMemo, useCallback } from 'react'
import { Plus, Sprout, Bell, BellOff } from 'lucide-react'
import { usePlants } from './hooks/usePlants'
import { daysUntilNext, careStatus } from './utils/dates'
import PlantCard from './components/PlantCard'
import PlantDetail from './components/PlantDetail'
import PlantModal from './components/PlantModal'
import SearchBar from './components/SearchBar'
import ReminderBanner from './components/ReminderBanner'

export default function App() {
  const {
    plants,
    addPlant,
    updatePlant,
    deletePlant,
    addPhoto,
    removePhoto,
    markWatered,
    markFertilized,
  } = usePlants()

  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedPlantId, setSelectedPlantId] = useState(null)
  const selectedPlant = plants.find((p) => p.id === selectedPlantId) || null
  const [search, setSearch] = useState('')
  const [filterLocation, setFilterLocation] = useState('')
  const [filterSunlight, setFilterSunlight] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [bannerDismissed, setBannerDismissed] = useState(false)
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    typeof Notification !== 'undefined' && Notification.permission === 'granted'
  )

  // Request notification permission
  const toggleNotifications = useCallback(async () => {
    if (notificationsEnabled) {
      setNotificationsEnabled(false)
      return
    }
    if (typeof Notification !== 'undefined') {
      const permission = await Notification.requestPermission()
      if (permission === 'granted') {
        setNotificationsEnabled(true)
        new Notification('Plant Tracker', {
          body: 'Notifications enabled! You\'ll be reminded when plants need water.',
          icon: '/plant.svg',
        })
      }
    }
  }, [notificationsEnabled])

  // Check for overdue plants and send notifications
  useEffect(() => {
    if (!notificationsEnabled) return
    const overdue = plants.filter((p) => {
      const days = daysUntilNext(p.lastWatered, p.wateringFrequencyDays)
      return careStatus(days) === 'overdue'
    })
    if (overdue.length > 0) {
      const names = overdue.map((p) => p.name).join(', ')
      new Notification('Plants need water!', {
        body: `${names} ${overdue.length > 1 ? 'are' : 'is'} overdue for watering.`,
        icon: '/plant.svg',
      })
    }
  }, [notificationsEnabled, plants])

  // Reset banner when plants change
  useEffect(() => {
    setBannerDismissed(false)
  }, [plants.length])

  // Collect unique locations for filter
  const locations = useMemo(() => {
    const set = new Set(plants.map((p) => p.location).filter(Boolean))
    return Array.from(set).sort()
  }, [plants])

  // Filtered plants
  const filteredPlants = useMemo(() => {
    return plants.filter((p) => {
      if (search) {
        const q = search.toLowerCase()
        if (!p.name?.toLowerCase().includes(q) && !p.species?.toLowerCase().includes(q)) {
          return false
        }
      }
      if (filterLocation && p.location !== filterLocation) return false
      if (filterSunlight && p.sunlight !== filterSunlight) return false
      if (filterStatus) {
        const days = daysUntilNext(p.lastWatered, p.wateringFrequencyDays)
        if (careStatus(days) !== filterStatus) return false
      }
      return true
    })
  }, [plants, search, filterLocation, filterSunlight, filterStatus])

  const handleAdd = (plant) => {
    addPlant(plant)
    setShowAddModal(false)
  }

  const handleQuickWater = (id) => {
    markWatered(id)
  }

  const handleWaterAll = () => {
    plants.forEach((p) => {
      const days = daysUntilNext(p.lastWatered, p.wateringFrequencyDays)
      if (careStatus(days) === 'overdue') markWatered(p.id)
    })
  }

  const overdueCount = plants.filter((p) => {
    const days = daysUntilNext(p.lastWatered, p.wateringFrequencyDays)
    return careStatus(days) === 'overdue'
  }).length

  return (
    <div className="min-h-screen bg-gradient-to-b from-plant-50/50 to-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-plant-400 to-plant-600 flex items-center justify-center shadow-sm">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Plant Tracker</h1>
                <p className="text-xs text-gray-500">
                  {plants.length} plant{plants.length !== 1 ? 's' : ''}
                  {overdueCount > 0 && <span className="text-red-500"> · {overdueCount} need water</span>}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleNotifications}
                className="p-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
                title={notificationsEnabled ? 'Notifications on' : 'Enable notifications'}
              >
                {notificationsEnabled ? (
                  <Bell className="w-5 h-5 text-plant-600" />
                ) : (
                  <BellOff className="w-5 h-5 text-gray-400" />
                )}
              </button>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-plant-500 text-white hover:bg-plant-600 transition-colors font-medium shadow-sm"
              >
                <Plus className="w-5 h-5" />
                <span className="hidden sm:inline">Add Plant</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Reminder banner */}
        {!bannerDismissed && (
          <ReminderBanner
            plants={plants}
            onWaterAll={handleWaterAll}
            onDismiss={() => setBannerDismissed(true)}
          />
        )}

        {/* Search & filter */}
        {plants.length > 0 && (
          <SearchBar
            search={search}
            setSearch={setSearch}
            filterLocation={filterLocation}
            setFilterLocation={setFilterLocation}
            filterSunlight={filterSunlight}
            setFilterSunlight={setFilterSunlight}
            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
            locations={locations}
          />
        )}

        {/* Plant grid */}
        {filteredPlants.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredPlants.map((plant) => (
              <PlantCard
                key={plant.id}
                plant={plant}
                onClick={() => setSelectedPlantId(plant.id)}
                onQuickWater={handleQuickWater}
              />
            ))}
          </div>
        ) : plants.length === 0 ? (
          <EmptyState onAdd={() => setShowAddModal(true)} />
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No plants match your filters</p>
            <button
              onClick={() => {
                setSearch('')
                setFilterLocation('')
                setFilterSunlight('')
                setFilterStatus('')
              }}
              className="mt-2 text-plant-600 hover:text-plant-700 font-medium"
            >
              Clear filters
            </button>
          </div>
        )}
      </main>

      {/* Modals */}
      {showAddModal && (
        <PlantModal onClose={() => setShowAddModal(false)} onAdd={handleAdd} />
      )}
      {selectedPlant && (
        <PlantDetail
          plant={selectedPlant}
          onClose={() => setSelectedPlantId(null)}
          onUpdate={updatePlant}
          onDelete={(id) => {
            deletePlant(id)
            setSelectedPlantId(null)
          }}
          onAddPhoto={addPhoto}
          onRemovePhoto={removePhoto}
          onMarkWatered={markWatered}
          onMarkFertilized={markFertilized}
        />
      )}
    </div>
  )
}

function EmptyState({ onAdd }) {
  return (
    <div className="text-center py-20">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-plant-100 to-plant-200 mb-4">
        <Sprout className="w-10 h-10 text-plant-500" />
      </div>
      <h2 className="text-2xl font-bold text-gray-700">No plants yet!</h2>
      <p className="text-gray-500 mt-2 max-w-sm mx-auto">
        Start tracking your plant collection by adding your first plant.
      </p>
      <button
        onClick={onAdd}
        className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-plant-500 text-white hover:bg-plant-600 transition-colors font-medium shadow-sm"
      >
        <Plus className="w-5 h-5" />
        Add First Plant
      </button>
    </div>
  )
}

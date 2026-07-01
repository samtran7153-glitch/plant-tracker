import { Droplets, MapPin, Sun, FlaskConical, Calendar } from 'lucide-react'
import { daysUntilNext, formatDate, relativeDays, careStatus } from '../utils/dates'

const sunlightLabels = {
  low: 'Low light',
  medium: 'Medium light',
  bright: 'Bright indirect',
  direct: 'Direct sun',
}

const statusColors = {
  overdue: 'bg-red-100 text-red-700 border-red-200',
  soon: 'bg-amber-100 text-amber-700 border-amber-200',
  ok: 'bg-plant-100 text-plant-700 border-plant-200',
  unknown: 'bg-gray-100 text-gray-500 border-gray-200',
}

export default function PlantCard({ plant, onClick, onQuickWater }) {
  const waterDays = daysUntilNext(plant.lastWatered, plant.wateringFrequencyDays)
  const fertDays = daysUntilNext(plant.lastFertilized, plant.fertilizingFrequencyDays)
  const waterStatus = careStatus(waterDays)
  const latestPhoto = plant.photos?.length ? plant.photos[plant.photos.length - 1] : null

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer rounded-2xl border border-gray-200 bg-white overflow-hidden hover:shadow-lg hover:border-plant-300 transition-all duration-200 animate-scale-in"
    >
      {/* Photo or placeholder */}
      <div className="relative h-40 bg-gradient-to-br from-plant-50 to-plant-100 overflow-hidden">
        {latestPhoto ? (
          <img
            src={latestPhoto.dataUrl}
            alt={plant.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-16 h-16 text-plant-300">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19.2 2.96c1.4 3.3-.5 6.8-2 8.3-3 3-6 4-6 4" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 21c0-3 1.85-5.36 5.08-6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M11 20c2.5-3.5 5.5-7.5 5.5-12" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        )}
        {/* Watering status badge */}
        <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium border ${statusColors[waterStatus]}`}>
          {waterStatus === 'overdue' ? 'Needs water!' : waterStatus === 'soon' ? 'Water soon' : 'Happy'}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-lg leading-tight">{plant.name}</h3>
        {plant.species && (
          <p className="text-sm text-gray-500 italic mt-0.5">{plant.species}</p>
        )}

        <div className="mt-3 space-y-1.5 text-sm text-gray-600">
          {plant.location && (
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gray-400" />
              <span>{plant.location}</span>
            </div>
          )}
          {plant.sunlight && (
            <div className="flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-gray-400" />
              <span>{sunlightLabels[plant.sunlight]}</span>
            </div>
          )}
        </div>

        {/* Watering info */}
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-sm">
            <Droplets className={`w-4 h-4 ${waterStatus === 'overdue' ? 'text-red-500' : waterStatus === 'soon' ? 'text-amber-500' : 'text-plant-500'}`} />
            <span className="text-gray-600">{relativeDays(waterDays)}</span>
          </div>
          {(waterStatus === 'overdue' || waterStatus === 'soon') && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onQuickWater(plant.id)
              }}
              className="opacity-0 group-hover:opacity-100 text-xs px-2.5 py-1 rounded-lg bg-plant-500 text-white hover:bg-plant-600 transition-all font-medium"
            >
              Water now
            </button>
          )}
        </div>

        {plant.fertilizingFrequencyDays > 0 && fertDays !== null && (
          <div className="mt-1.5 flex items-center gap-1.5 text-sm">
            <FlaskConical className={`w-4 h-4 ${careStatus(fertDays) === 'overdue' ? 'text-red-500' : 'text-gray-400'}`} />
            <span className="text-gray-500">Fertilize {relativeDays(fertDays)}</span>
          </div>
        )}
      </div>
    </div>
  )
}

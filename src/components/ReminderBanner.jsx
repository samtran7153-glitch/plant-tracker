import { Droplets, AlertCircle } from 'lucide-react'
import { daysUntilNext, careStatus } from '../utils/dates'

export default function ReminderBanner({ plants, onWaterAll, onDismiss }) {
  const overdue = plants.filter((p) => {
    const days = daysUntilNext(p.lastWatered, p.wateringFrequencyDays)
    return careStatus(days) === 'overdue'
  })

  const soon = plants.filter((p) => {
    const days = daysUntilNext(p.lastWatered, p.wateringFrequencyDays)
    return careStatus(days) === 'soon'
  })

  if (overdue.length === 0 && soon.length === 0) return null

  const total = overdue.length + soon.length

  return (
    <div className={`rounded-2xl p-4 border animate-slide-up ${
      overdue.length > 0
        ? 'bg-red-50 border-red-200'
        : 'bg-amber-50 border-amber-200'
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            overdue.length > 0 ? 'bg-red-100' : 'bg-amber-100'
          }`}>
            {overdue.length > 0 ? (
              <AlertCircle className="w-5 h-5 text-red-600" />
            ) : (
              <Droplets className="w-5 h-5 text-amber-600" />
            )}
          </div>
          <div>
            <p className={`font-semibold ${overdue.length > 0 ? 'text-red-800' : 'text-amber-800'}`}>
              {overdue.length > 0
                ? `${overdue.length} plant${overdue.length > 1 ? 's' : ''} need water now!`
                : `${soon.length} plant${soon.length > 1 ? 's' : ''} need water soon`}
            </p>
            <p className={`text-sm ${overdue.length > 0 ? 'text-red-600' : 'text-amber-600'}`}>
              {overdue.map((p) => p.name).join(', ')}
              {overdue.length > 0 && soon.length > 0 && ' · '}
              {soon.length > 0 && soon.map((p) => p.name).join(', ')}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {overdue.length > 0 && (
            <button
              onClick={onWaterAll}
              className="px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 transition-colors text-sm font-medium"
            >
              Water all
            </button>
          )}
          <button
            onClick={onDismiss}
            className="p-2 rounded-lg hover:bg-black/5 transition-colors"
          >
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

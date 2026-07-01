import { useState, useEffect } from 'react'
import { X, Droplets, FlaskConical, MapPin, Sun, Calendar, FileText, Trash2, Plus, Image as ImageIcon } from 'lucide-react'
import { formatDate, daysUntilNext, relativeDays, careStatus, todayISO } from '../utils/dates'

const sunlightOptions = [
  { value: 'low', label: 'Low light' },
  { value: 'medium', label: 'Medium light' },
  { value: 'bright', label: 'Bright indirect' },
  { value: 'direct', label: 'Direct sun' },
]

export default function PlantDetail({ plant, onClose, onUpdate, onDelete, onAddPhoto, onRemovePhoto, onMarkWatered, onMarkFertilized }) {
  const [editing, setEditing] = useState(false)
  const [showPhotoForm, setShowPhotoForm] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [journalEntry, setJournalEntry] = useState({ date: todayISO(), note: '' })

  const waterDays = daysUntilNext(plant.lastWatered, plant.wateringFrequencyDays)
  const fertDays = daysUntilNext(plant.lastFertilized, plant.fertilizingFrequencyDays)

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      onAddPhoto(plant.id, ev.target.result, journalEntry)
      setJournalEntry({ date: todayISO(), note: '' })
      setShowPhotoForm(false)
    }
    reader.readAsDataURL(file)
  }

  const handleEditSave = (updates) => {
    onUpdate(plant.id, updates)
    setEditing(false)
  }

  if (editing) {
    return (
      <PlantEditForm
        plant={plant}
        onSave={handleEditSave}
        onCancel={() => setEditing(false)}
      />
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 animate-fade-in" onClick={onClose}>
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with photo */}
        <div className="relative h-56 bg-gradient-to-br from-plant-50 to-plant-200">
          {plant.photos?.length > 0 && (
            <img
              src={plant.photos[plant.photos.length - 1].dataUrl}
              alt={plant.name}
              className="w-full h-full object-cover"
            />
          )}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-2 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{plant.name}</h2>
              {plant.species && <p className="text-gray-500 italic">{plant.species}</p>}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setEditing(true)}
                className="px-3 py-1.5 text-sm rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors font-medium text-gray-700"
              >
                Edit
              </button>
              {!confirmDelete ? (
                <button
                  onClick={() => setConfirmDelete(true)}
                  className="p-1.5 rounded-lg border border-gray-200 hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              ) : (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onDelete(plant.id)}
                    className="px-2 py-1 text-xs rounded-lg bg-red-500 text-white hover:bg-red-600 font-medium"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => setConfirmDelete(false)}
                    className="px-2 py-1 text-xs rounded-lg border border-gray-200 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Quick actions */}
          <div className="mt-4 flex gap-2">
            <button
              onClick={() => onMarkWatered(plant.id)}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-plant-500 text-white hover:bg-plant-600 transition-colors font-medium"
            >
              <Droplets className="w-4 h-4" />
              Mark Watered
            </button>
            {plant.fertilizingFrequencyDays > 0 && (
              <button
                onClick={() => onMarkFertilized(plant.id)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 text-white hover:bg-amber-600 transition-colors font-medium"
              >
                <FlaskConical className="w-4 h-4" />
                Mark Fertilized
              </button>
            )}
          </div>

          {/* Care schedule */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className={`p-4 rounded-xl border ${careStatus(waterDays) === 'overdue' ? 'bg-red-50 border-red-200' : careStatus(waterDays) === 'soon' ? 'bg-amber-50 border-amber-200' : 'bg-plant-50 border-plant-200'}`}>
              <div className="flex items-center gap-2 text-gray-600 text-sm font-medium">
                <Droplets className="w-4 h-4" />
                Watering
              </div>
              <p className="mt-1 text-lg font-semibold text-gray-800">{relativeDays(waterDays)}</p>
              <p className="text-xs text-gray-500 mt-0.5">Every {plant.wateringFrequencyDays || '?'} days</p>
              <p className="text-xs text-gray-500">Last: {formatDate(plant.lastWatered)}</p>
            </div>

            {plant.fertilizingFrequencyDays > 0 ? (
              <div className={`p-4 rounded-xl border ${careStatus(fertDays) === 'overdue' ? 'bg-red-50 border-red-200' : careStatus(fertDays) === 'soon' ? 'bg-amber-50 border-amber-200' : 'bg-gray-50 border-gray-200'}`}>
                <div className="flex items-center gap-2 text-gray-600 text-sm font-medium">
                  <FlaskConical className="w-4 h-4" />
                  Fertilizing
                </div>
                <p className="mt-1 text-lg font-semibold text-gray-800">{relativeDays(fertDays)}</p>
                <p className="text-xs text-gray-500 mt-0.5">Every {plant.fertilizingFrequencyDays} days</p>
                <p className="text-xs text-gray-500">Last: {formatDate(plant.lastFertilized)}</p>
              </div>
            ) : (
              <div className="p-4 rounded-xl border bg-gray-50 border-gray-200">
                <div className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                  <FlaskConical className="w-4 h-4" />
                  Fertilizing
                </div>
                <p className="mt-1 text-lg font-semibold text-gray-400">Not set</p>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="mt-6 space-y-3">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Details</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {plant.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700">{plant.location}</span>
                </div>
              )}
              {plant.sunlight && (
                <div className="flex items-center gap-2">
                  <Sun className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700 capitalize">{plant.sunlight} light</span>
                </div>
              )}
              {plant.dateAcquired && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700">Acquired {formatDate(plant.dateAcquired)}</span>
                </div>
              )}
            </div>

            {plant.notes && (
              <div className="mt-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  <FileText className="w-4 h-4" />
                  Notes
                </div>
                <p className="text-gray-700 text-sm whitespace-pre-wrap bg-gray-50 rounded-xl p-3">{plant.notes}</p>
              </div>
            )}
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Growth Journal ({plant.photos?.length || 0})</h3>
                {plant.photos?.length > 1 && (
                  <p className="text-xs text-gray-400 mt-1">Tracking since {formatDate(plant.photos[0].date)}</p>
                )}
              </div>
              <button
                onClick={() => setShowPhotoForm(!showPhotoForm)}
                className="flex items-center gap-1 text-sm text-plant-600 hover:text-plant-700 font-medium"
              >
                <Plus className="w-4 h-4" />
                Add entry
              </button>
            </div>

            {showPhotoForm && (
              <div className="mb-4 p-4 rounded-xl border border-plant-100 bg-plant-50/50 space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Entry Date</label>
                  <input
                    type="date"
                    value={journalEntry.date}
                    onChange={(e) => setJournalEntry({ ...journalEntry, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-plant-500 focus:border-transparent outline-none transition-all bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Journal Note</label>
                  <textarea
                    value={journalEntry.note}
                    onChange={(e) => setJournalEntry({ ...journalEntry, note: e.target.value })}
                    rows="2"
                    placeholder="New leaf, repotted, first bloom, etc."
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-plant-500 focus:border-transparent outline-none transition-all resize-none bg-white"
                  />
                </div>
                <label className="flex flex-col items-center justify-center gap-2 p-6 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-plant-400 hover:bg-white transition-colors bg-white/70">
                  <ImageIcon className="w-8 h-8 text-gray-400" />
                  <span className="text-sm text-gray-500">Click to take or upload a photo</span>
                  <input type="file" accept="image/*" capture="environment" onChange={handlePhotoUpload} className="hidden" />
                </label>
              </div>
            )}

            {plant.photos?.length > 0 ? (
              <div className="space-y-3">
                {[...plant.photos].sort((a, b) => new Date(b.date) - new Date(a.date)).map((photo) => (
                  <div key={photo.id} className="group rounded-xl border border-gray-200 bg-white overflow-hidden">
                    <img src={photo.dataUrl} alt="" className="w-full max-h-72 object-cover" />
                    <div className="p-3 flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          {formatDate(photo.date)}
                        </div>
                        {photo.note && <p className="text-sm text-gray-600 mt-1 whitespace-pre-wrap">{photo.note}</p>}
                      </div>
                      <button
                        onClick={() => onRemovePhoto(plant.id, photo.id)}
                        className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 p-1.5 rounded-full bg-red-50 text-red-500 hover:bg-red-100 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              !showPhotoForm && (
                <p className="text-sm text-gray-400">No journal entries yet. Add one to track growth over time!</p>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function PlantEditForm({ plant, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: plant.name || '',
    species: plant.species || '',
    location: plant.location || '',
    dateAcquired: plant.dateAcquired || '',
    wateringFrequencyDays: plant.wateringFrequencyDays || 7,
    fertilizingFrequencyDays: plant.fertilizingFrequencyDays || 0,
    sunlight: plant.sunlight || '',
    notes: plant.notes || '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(form)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 animate-fade-in" onClick={onCancel}>
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 pb-4">
          <h2 className="text-xl font-bold text-gray-800">Edit Plant</h2>
          <button onClick={onCancel} className="p-2 rounded-full hover:bg-gray-100">
            <X className="w-5 h-5" />
          </button>
        </div>
        <PlantFormFields form={form} setForm={setForm} onSubmit={handleSubmit} submitLabel="Save Changes" />
      </div>
    </div>
  )
}

export function PlantFormFields({ form, setForm, onSubmit, submitLabel, children }) {
  return (
    <form onSubmit={onSubmit} className="px-6 pb-6 space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Plant Name *</label>
        <input
          required
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="e.g. Monsieur Leaf"
          className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-plant-500 focus:border-transparent outline-none transition-all"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Species / Type</label>
        <input
          type="text"
          value={form.species}
          onChange={(e) => setForm({ ...form, species: e.target.value })}
          placeholder="e.g. Monstera Deliciosa"
          className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-plant-500 focus:border-transparent outline-none transition-all"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="e.g. Living room"
            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-plant-500 focus:border-transparent outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Sunlight</label>
          <select
            value={form.sunlight}
            onChange={(e) => setForm({ ...form, sunlight: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-plant-500 focus:border-transparent outline-none transition-all bg-white"
          >
            <option value="">Select...</option>
            {sunlightOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Water every (days)</label>
          <input
            type="number"
            min="1"
            value={form.wateringFrequencyDays}
            onChange={(e) => setForm({ ...form, wateringFrequencyDays: parseInt(e.target.value) || 7 })}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-plant-500 focus:border-transparent outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Fertilize every (days)</label>
          <input
            type="number"
            min="0"
            value={form.fertilizingFrequencyDays}
            onChange={(e) => setForm({ ...form, fertilizingFrequencyDays: parseInt(e.target.value) || 0 })}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-plant-500 focus:border-transparent outline-none transition-all"
          />
          <p className="text-xs text-gray-400 mt-1">Set to 0 for no fertilizing schedule</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Date Acquired</label>
        <input
          type="date"
          value={form.dateAcquired}
          onChange={(e) => setForm({ ...form, dateAcquired: e.target.value })}
          className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-plant-500 focus:border-transparent outline-none transition-all"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
        <textarea
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          rows="3"
          placeholder="Any special care instructions, observations, etc."
          className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-plant-500 focus:border-transparent outline-none transition-all resize-none"
        />
      </div>

      {children}

      <button
        type="submit"
        className="w-full py-2.5 rounded-xl bg-plant-500 text-white hover:bg-plant-600 transition-colors font-medium"
      >
        {submitLabel}
      </button>
    </form>
  )
}

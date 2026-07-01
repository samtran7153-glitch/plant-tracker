import { useState } from 'react'
import { X, Plus, Image as ImageIcon } from 'lucide-react'
import { PlantFormFields } from './PlantDetail'
import { todayISO } from '../utils/dates'

export default function PlantModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    name: '',
    species: '',
    location: '',
    dateAcquired: '',
    wateringFrequencyDays: 7,
    fertilizingFrequencyDays: 0,
    sunlight: '',
    notes: '',
    lastWatered: new Date().toISOString(),
    lastFertilized: '',
  })
  const [firstEntry, setFirstEntry] = useState({ date: todayISO(), note: '' })

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setForm({
        ...form,
        photos: [{ id: crypto.randomUUID(), dataUrl: ev.target.result, date: firstEntry.date, note: firstEntry.note }],
      })
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onAdd({
      ...form,
      photos: form.photos?.map((photo, index) =>
        index === 0 ? { ...photo, date: firstEntry.date, note: firstEntry.note } : photo
      ),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 animate-fade-in" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-plant-100 flex items-center justify-center">
              <Plus className="w-5 h-5 text-plant-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Add New Plant</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
            <X className="w-5 h-5" />
          </button>
        </div>
        <PlantFormFields form={form} setForm={setForm} onSubmit={handleSubmit} submitLabel="Add Plant">
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">First Journal Entry</label>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Entry Date</label>
              <input
                type="date"
                value={firstEntry.date}
                onChange={(e) => setFirstEntry({ ...firstEntry, date: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-plant-500 focus:border-transparent outline-none transition-all bg-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Journal Note</label>
              <textarea
                value={firstEntry.note}
                onChange={(e) => setFirstEntry({ ...firstEntry, note: e.target.value })}
                rows="2"
                placeholder="New plant, first photo, just repotted, etc."
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-plant-500 focus:border-transparent outline-none transition-all resize-none bg-white"
              />
            </div>
            <label className="flex flex-col items-center justify-center gap-2 p-6 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-plant-400 hover:bg-plant-50 transition-colors overflow-hidden">
              {form.photos?.[0] ? (
                <img src={form.photos[0].dataUrl} alt="Plant preview" className="w-full max-h-40 object-cover rounded-lg" />
              ) : (
                <>
                  <ImageIcon className="w-8 h-8 text-gray-400" />
                  <span className="text-sm text-gray-500">Click to take or upload a photo</span>
                </>
              )}
              <input type="file" accept="image/*" capture="environment" onChange={handlePhotoUpload} className="hidden" />
            </label>
          </div>
        </PlantFormFields>
      </div>
    </div>
  )
}

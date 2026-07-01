import { useState } from 'react'
import { X, Plus } from 'lucide-react'
import { PlantFormFields } from './PlantDetail'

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

  const handleSubmit = (e) => {
    e.preventDefault()
    onAdd(form)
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
        <PlantFormFields form={form} setForm={setForm} onSubmit={handleSubmit} submitLabel="Add Plant" />
      </div>
    </div>
  )
}

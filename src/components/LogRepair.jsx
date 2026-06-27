import { useState } from 'react'
import PropertyPreview from './PropertyPreview'

const properties = {
  prop1: {
    name: '42 Windsor St, Southbank',
    tenant: 'Johnson Family',
    phone: '(07) 3333 4444',
    repairs: [
      { title: 'Leaking bathroom tap', date: '26 Jun 2026', status: 'paid' },
      { title: 'Water damage under sink', date: '20 Jun 2026', status: 'completed' },
    ],
  },
  prop2: {
    name: '88 Riverside Ln, Fortitude Valley',
    tenant: 'Chen',
    phone: '(07) 3456 7890',
    repairs: [
      { title: 'Broken window latch, bedroom', date: '25 Jun 2026', status: 'scheduled' },
    ],
  },
  prop3: {
    name: '15 Eagle St, Brisbane CBD',
    tenant: 'Corporate Tenant',
    phone: '(07) 3123 4567',
    repairs: [
      { title: 'Air con not cooling, unit 3A', date: '23 Jun 2026', status: 'invoiced' },
      { title: 'Roof leak, 3rd floor', date: '10 Jun 2026', status: 'paid' },
    ],
  },
  prop4: {
    name: '120 Queen St, Brisbane CBD',
    tenant: 'Smith & Co',
    phone: '(07) 3111 2222',
    repairs: [
      { title: 'Door lock not working', date: '24 Jun 2026', status: 'completed' },
      { title: 'Light switch sparking', date: '15 Jun 2026', status: 'paid' },
    ],
  },
}

export default function LogRepair({ onClose }) {
  const [selectedProperty, setSelectedProperty] = useState('')
  const [description, setDescription] = useState('')
  const [tradie, setTradie] = useState('')
  const [accessNotes, setAccessNotes] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const propData = properties[selectedProperty]
    const tradieList = ['Done & Dusted', 'Elite Plumbing', 'Bright Electrical', 'Fast Fixes']
    alert(
      `Repair logged!\n\n${propData.name}\n${description}\n\nAssigned to: ${tradieList[parseInt(tradie) - 1]}\n\nThey'll quote and you'll approve.`
    )
    onClose()
  }

  const handlePropertyChange = (e) => {
    setSelectedProperty(e.target.value)
  }

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto flex flex-col">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 p-8 flex items-center justify-between">
        <button
          onClick={onClose}
          className="text-2xl font-bold text-gold hover:opacity-80 transition flex items-center gap-2"
        >
          ← Back
        </button>
        <h2 className="text-3xl font-bold text-charcoal">Log a Repair</h2>
        <div className="w-20" />
      </div>

      {/* Content */}
      <div className="flex-1 p-8">
        <div className="max-width-1200px mx-auto grid grid-cols-2 gap-8">
          {/* Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Property */}
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  Property *
                </label>
                <select
                  value={selectedProperty}
                  onChange={handlePropertyChange}
                  required
                  className="input-field"
                >
                  <option value="">Select a property...</option>
                  <option value="prop1">42 Windsor St, Southbank</option>
                  <option value="prop2">88 Riverside Ln, Fortitude Valley</option>
                  <option value="prop3">15 Eagle St, Brisbane CBD</option>
                  <option value="prop4">120 Queen St, Brisbane CBD</option>
                </select>
              </div>

              {/* Tenant */}
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  Tenant
                </label>
                <input
                  type="text"
                  value={selectedProperty ? properties[selectedProperty].tenant : ''}
                  disabled
                  className="input-field bg-gray-100 cursor-not-allowed"
                  placeholder="Auto-filled from property"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  What needs to be fixed? *
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  className="input-field resize-none min-h-[100px]"
                  placeholder="e.g., Leaking bathroom tap, water damage under sink"
                />
              </div>

              {/* Tradie */}
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  Assign to Tradie *
                </label>
                <select
                  value={tradie}
                  onChange={(e) => setTradie(e.target.value)}
                  required
                  className="input-field"
                >
                  <option value="">Select a tradie...</option>
                  <option value="1">Done & Dusted</option>
                  <option value="2">Elite Plumbing</option>
                  <option value="3">Bright Electrical</option>
                  <option value="4">Fast Fixes</option>
                </select>
              </div>

              {/* Access Notes */}
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  Access Notes
                </label>
                <input
                  type="text"
                  value={accessNotes}
                  onChange={(e) => setAccessNotes(e.target.value)}
                  className="input-field"
                  placeholder="Gate code, keys, special instructions..."
                />
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-4">
                <button type="submit" className="btn-primary flex-1">
                  Send to Tradie
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>

          {/* Property Preview */}
          <div>
            {selectedProperty ? (
              <PropertyPreview property={properties[selectedProperty]} />
            ) : (
              <div className="flex items-center justify-center h-96 text-gray-400 text-center">
                Select a property to see recent repairs
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

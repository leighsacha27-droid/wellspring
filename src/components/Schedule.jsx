export default function Schedule({ onLogRepair }) {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-4xl font-bold text-charcoal">Schedule</h2>
        <button onClick={onLogRepair} className="btn-primary">
          + Log Repair
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <p className="text-gray-600">Schedule view coming soon.</p>
      </div>
    </div>
  )
}

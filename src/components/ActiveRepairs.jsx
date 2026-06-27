export default function ActiveRepairs({ onLogRepair }) {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-4xl font-bold text-charcoal">Active Repairs</h2>
        <button onClick={onLogRepair} className="btn-primary">
          + Log Repair
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <p className="text-gray-600">Active Repairs list coming soon.</p>
      </div>
    </div>
  )
}

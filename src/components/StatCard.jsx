export default function StatCard({ label, value, highlight }) {
  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <p className={`text-sm mb-2 font-medium ${highlight ? 'text-red-600' : 'text-gray-600'}`}>
        {label}
      </p>
      <p className={`text-4xl font-bold ${highlight ? 'text-red-600' : 'text-charcoal'}`}>
        {value}
      </p>
    </div>
  )
}

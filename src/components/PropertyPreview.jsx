export default function PropertyPreview({ property }) {
  return (
    <div className="property-card">
      <div className="property-photo">Photo placeholder</div>

      <div className="mb-4">
        <h3 className="text-xl font-semibold text-charcoal mb-1">{property.name}</h3>
        <p className="text-sm text-gray-600">{property.tenant}</p>
      </div>

      <div className="mb-6">
        <div className="flex justify-between py-2 border-b border-gray-200 text-sm">
          <span className="text-gray-600">Tenant</span>
          <span className="font-medium text-charcoal">{property.tenant}</span>
        </div>
        <div className="flex justify-between py-2 border-b border-gray-200 text-sm">
          <span className="text-gray-600">Phone</span>
          <span className="font-medium text-charcoal">{property.phone}</span>
        </div>
      </div>

      {property.repairs && property.repairs.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-charcoal uppercase tracking-wide mb-4">
            Recent Repairs
          </h4>
          <div className="space-y-3">
            {property.repairs.map((repair, idx) => (
              <div key={idx} className="repair-item">
                <div className="font-medium text-charcoal text-sm mb-1">{repair.title}</div>
                <div className="text-xs text-gray-400 mb-2">{repair.date}</div>
                <span className={`repair-item-status ${repair.status}`}>
                  {repair.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

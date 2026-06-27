import StatCard from './StatCard'

const mockRepairs = [
  {
    id: 1,
    property: '42 Windsor St, Southbank',
    tenant: 'Johnson Family',
    description: 'Leaking bathroom tap, water damage under sink',
    amount: 185,
    status: 'completed',
    tradie: 'Done & Dusted',
    paymentStatus: 'paid',
  },
  {
    id: 2,
    property: '88 Riverside Ln, Fortitude Valley',
    tenant: 'Chen',
    description: 'Broken window latch, bedroom',
    amount: 120,
    status: 'scheduled',
    tradie: 'Done & Dusted',
    paymentStatus: null,
  },
  {
    id: 3,
    property: '15 Eagle St, Brisbane CBD',
    tenant: 'Corporate Tenant',
    description: 'Air con not cooling, unit 3A',
    amount: 450,
    status: 'invoiced',
    tradie: 'Done & Dusted',
    paymentStatus: 'awaiting',
  },
]

const statusColors = {
  completed: 'bg-wellspring-green/20 text-wellspring-green',
  scheduled: 'bg-blue-100 text-blue-700',
  invoiced: 'bg-amber-100 text-amber-700',
  paid: 'bg-wellspring-green/20 text-wellspring-green',
}

export default function Dashboard({ onLogRepair }) {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-4xl font-bold text-charcoal">Dashboard</h2>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard label="Active Repairs" value="8" />
        <StatCard label="Awaiting Approval" value="2" />
        <StatCard label="Overdue" value="1" highlight />
      </div>

      {/* Active Repairs */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-charcoal">Active Repairs</h3>
          <button onClick={onLogRepair} className="btn-primary">
            + Log Repair
          </button>
        </div>

        <div className="divide-y divide-gray-200">
          {mockRepairs.map((repair) => (
            <div key={repair.id} className="p-6 hover:bg-gray-50 cursor-pointer transition">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-base text-charcoal">{repair.property}</h4>
                  <p className="text-sm text-gray-600">{repair.tenant}</p>
                </div>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${statusColors[repair.status]}`}>
                  {repair.status.charAt(0).toUpperCase() + repair.status.slice(1)}
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-3">{repair.description}</p>
              <div className="flex items-center justify-between">
                <div className="text-sm">
                  <span className="font-semibold text-charcoal">${repair.amount}</span>
                  <span className="text-gray-600 ml-4">Tradie: {repair.tradie}</span>
                </div>
                {repair.paymentStatus && (
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${repair.paymentStatus === 'paid' ? 'bg-wellspring-green/20 text-wellspring-green' : 'bg-amber-100 text-amber-700'}`}>
                    {repair.paymentStatus === 'paid' ? '✓ Paid' : '⚠ Awaiting approval'}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

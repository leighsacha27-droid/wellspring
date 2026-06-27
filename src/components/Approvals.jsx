import { useState } from 'react'

const workApprovals = [
  {
    id: 1,
    overLimit: true,
    property: '15 Eagle St, Brisbane CBD',
    tenant: 'Corporate Tenant',
    description: 'Air con not cooling, unit 3A',
    amount: 2450,
    limit: 2000,
    status: 'Quoted',
    tradie: 'Done & Dusted',
    requestedBy: 'Lisa (PM)',
  },
  {
    id: 2,
    overLimit: false,
    property: '42 Windsor St, Southbank',
    tenant: 'Johnson Family',
    description: 'Leaking bathroom tap, water damage under sink',
    amount: 185,
    status: 'Quoted',
    tradie: 'Done & Dusted',
    requestedBy: 'Lisa (PM)',
  },
  {
    id: 3,
    overLimit: false,
    property: '88 Riverside Ln, Fortitude Valley',
    tenant: 'Chen',
    description: 'Broken window latch, bedroom',
    amount: 120,
    status: 'Quoted',
    tradie: 'Done & Dusted',
    requestedBy: 'Ray (PM)',
  },
]

const invoiceApprovals = [
  {
    id: 1,
    property: '42 Windsor St, Southbank',
    tenant: 'Johnson Family',
    description: 'Leaking bathroom tap repair',
    amount: 185,
    invoice: 'INV-002847',
    status: 'Completed',
    tradie: 'Done & Dusted',
  },
  {
    id: 2,
    property: '15 Eagle St, Brisbane CBD',
    tenant: 'Corporate Tenant',
    description: 'Air con repair — unit 3A',
    amount: 2450,
    invoice: 'INV-002846',
    status: 'Completed',
    tradie: 'Done & Dusted',
  },
]

function ApprovalCard({ approval, type = 'work', onApprove, onDecline }) {
  return (
    <div className={`approval-card ${approval.overLimit ? 'over-limit' : ''}`}>
      <div>
        {approval.overLimit && (
          <span className="approval-badge over-limit">⚠ NEEDS DIRECTOR APPROVAL</span>
        )}
        {!approval.overLimit && type === 'work' && (
          <span className="approval-badge work">WORK QUOTE</span>
        )}
        {type === 'invoice' && (
          <span className="approval-badge invoice">INVOICE</span>
        )}

        <h3 className="text-xl font-semibold text-charcoal mb-2">{approval.property}</h3>
        <p className="text-charcoal font-medium mb-1">{approval.description}</p>
        <p className="text-gray-600 text-sm mb-4">{approval.tenant}</p>

        <div className="text-3xl font-bold text-charcoal my-4">${approval.amount}</div>

        <div className="flex gap-8 text-sm mb-4">
          <div className="flex flex-col">
            <span className="text-xs uppercase text-gray-600 tracking-wide mb-1">
              {type === 'work' ? 'Status' : 'Invoice'}
            </span>
            <span className="font-medium text-charcoal">
              {type === 'work' ? approval.status : approval.invoice}
            </span>
          </div>
          {approval.limit && (
            <div className="flex flex-col">
              <span className="text-xs uppercase text-gray-600 tracking-wide mb-1">Limit</span>
              <span className="font-medium text-charcoal">${approval.limit}</span>
            </div>
          )}
          <div className="flex flex-col">
            <span className="text-xs uppercase text-gray-600 tracking-wide mb-1">
              {type === 'work' ? 'Tradie' : 'Tradie'}
            </span>
            <span className="font-medium text-charcoal">{approval.tradie}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs uppercase text-gray-600 tracking-wide mb-1">
              {type === 'work' ? 'Requested By' : 'Status'}
            </span>
            <span className="font-medium text-charcoal">
              {type === 'work' ? approval.requestedBy : approval.status}
            </span>
          </div>
        </div>

        {type === 'invoice' && (
          <p className="text-sm text-gray-600 mt-4">
            Ready for payment run. Approving will batch for processing.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2 min-w-[140px]">
        {type === 'work' ? (
          <>
            <button onClick={() => onApprove(approval.id)} className="btn-primary btn-small">
              Approve
            </button>
            <button onClick={() => onDecline(approval.id)} className="btn-secondary btn-small">
              {approval.overLimit ? 'Defer to Dir' : 'Decline'}
            </button>
          </>
        ) : (
          <>
            <button onClick={() => onApprove(approval.id)} className="btn-primary btn-small">
              Approve for Pay
            </button>
            <button onClick={() => onDecline(approval.id)} className="btn-secondary btn-small">
              Hold
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default function Approvals({ onLogRepair }) {
  const [activeTab, setActiveTab] = useState('work')

  const handleApprove = (id) => {
    alert(`Approved ID: ${id}`)
  }

  const handleDecline = (id) => {
    alert(`Declined/Held ID: ${id}`)
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-4xl font-bold text-charcoal">Approvals</h2>
        <button onClick={onLogRepair} className="btn-primary">
          + Log Repair
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b-2 border-gray-200 mb-8">
        <button
          onClick={() => setActiveTab('work')}
          className={`tab-button ${activeTab === 'work' ? 'active' : ''}`}
        >
          Work Approvals
        </button>
        <button
          onClick={() => setActiveTab('invoice')}
          className={`tab-button ${activeTab === 'invoice' ? 'active' : ''}`}
        >
          Invoice Approvals
        </button>
      </div>

      {/* Work Approvals Tab */}
      {activeTab === 'work' && (
        <div>
          {workApprovals.map((approval) => (
            <ApprovalCard
              key={approval.id}
              approval={approval}
              type="work"
              onApprove={handleApprove}
              onDecline={handleDecline}
            />
          ))}
        </div>
      )}

      {/* Invoice Approvals Tab */}
      {activeTab === 'invoice' && (
        <div>
          {invoiceApprovals.map((approval) => (
            <ApprovalCard
              key={approval.id}
              approval={approval}
              type="invoice"
              onApprove={handleApprove}
              onDecline={handleDecline}
            />
          ))}
        </div>
      )}
    </div>
  )
}

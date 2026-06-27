import { Link } from 'react-router-dom'

export default function Sidebar({ currentPath }) {
  const navItems = [
    { label: 'Dashboard', path: '/' },
    { label: 'Active Repairs', path: '/repairs' },
    { label: 'Schedule', path: '/schedule' },
    { label: 'Approvals', path: '/approvals' },
  ]

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-6">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="h-10 w-10 bg-gold rounded-full flex items-center justify-center">
          <span className="text-lg font-bold text-charcoal">W</span>
        </div>
        <h1 className="text-2xl font-bold text-gold">Wellspring</h1>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block w-full text-left px-4 py-3 rounded font-medium border-l-4 transition-all ${
              currentPath === item.path
                ? 'text-gold border-l-gold bg-gold/5'
                : 'text-charcoal border-l-transparent hover:bg-gray-100'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}

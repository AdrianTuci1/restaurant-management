import { 
  Home, 
  Calendar, 
  Phone, 
  Database, 
  BarChart3, 
  Settings,
  HandPlatter
} from 'lucide-react'

const Sidebar = ({ activeSection, setActiveSection, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'reservations', label: 'Rezervări', icon: Calendar },
    { id: 'tables', label: 'Mese & Capacitate', icon: HandPlatter },
    { id: 'ai-calls', label: 'Apeluri AI', icon: Phone },
    { id: 'clients', label: 'Clienți', icon: Database },
    { id: 'reports', label: 'Raportare', icon: BarChart3 },
    { id: 'settings', label: 'Setări', icon: Settings },
  ]

  return (
    <div className={`bg-card border-r border-border transition-all duration-300 ${
      isOpen ? 'w-[260px]' : 'w-16'
    }`}>

      
      <nav className="space-y-2 p-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-colors ${
                activeSection === item.id
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-accent text-foreground'
              } ${!isOpen ? 'justify-center' : ''}`}
            >
              <Icon size={24} />
              {isOpen && <span className="font-medium">{item.label}</span>}
            </button>
          )
        })}
      </nav>
    </div>
  )
}

export default Sidebar

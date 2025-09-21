import { Menu, LogOut, User } from 'lucide-react'

const Header = ({ sidebarOpen, setSidebarOpen, activeSection, userInfo, onSignOut, isDemoMode }) => {
  const getSectionTitle = (section) => {
    const titles = {
      dashboard: 'Dashboard',
      reservations: 'Rezervări',
      tables: 'Mese & Capacitate',
      'ai-calls': 'Apeluri AI',
      clients: 'Clienți',
      reports: 'Raportare',
      settings: 'Setări'
    }
    return titles[section] || 'Dashboard'
  }

  return (
    <header className="bg-card border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-accent rounded-md transition-colors"
          >
            <Menu size={20} />
          </button>
          <h2 className="text-2xl font-semibold text-foreground">
            {getSectionTitle(activeSection)}
          </h2>
        </div>
        
        <div className="flex items-center gap-4">
          {isDemoMode && (
            <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
              Mod Demo
            </div>
          )}
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm">
              <User size={16} className="text-muted-foreground" />
              <div className="text-right">
                <div className="font-medium text-foreground">
                  {userInfo?.nume}
                </div>
                <div className="text-xs text-muted-foreground">
                  {userInfo?.alias}
                </div>
              </div>
            </div>
            
            <button
              onClick={onSignOut}
              className="p-2 hover:bg-accent rounded-md transition-colors text-muted-foreground hover:text-foreground"
              title="Deconectare"
            >
              <LogOut size={18} />
            </button>
          </div>

        </div>
      </div>
    </header>
  )
}

export default Header

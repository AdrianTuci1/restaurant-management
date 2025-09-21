import { Settings as SettingsIcon, Bot, Calendar, Bell, Save, Globe, Volume2, Clock } from 'lucide-react'

const Settings = () => {
  const aiConfig = {
    language: 'română',
    tone: 'prietenos și profesional',
    voiceSpeed: 'normal',
    greeting: 'Bună ziua! Sunteți la Restaurantul Nostru. Cu ce vă pot ajuta astăzi?'
  }

  const reservationRules = [
    { rule: 'Rezervările se pot face cu maxim 30 zile înainte', enabled: true },
    { rule: 'No-show-urile se taxează cu 50% din meniul mediu', enabled: false },
    { rule: 'Rezervările pentru peste 8 persoane necesită confirmare', enabled: true }
  ]

  const notifications = [
    { type: 'email', title: 'Email pentru noi rezervări', enabled: true },
    { type: 'sms', title: 'SMS pentru anulări', enabled: false },
    { type: 'push', title: 'Notificări push pentru conflicte', enabled: true },
    { type: 'sound', title: 'Sunet pentru apeluri AI', enabled: true }
  ]

  return (
    <div className="space-y-6">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI Configuration */}
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Bot className="h-5 w-5" />
            Configurație AI
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Limbaj
              </label>
              <select className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                <option value="română">Română</option>
                <option value="engleză">Engleză</option>
                <option value="franceză">Franceză</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Tonul conversației
              </label>
              <select className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                <option value="prietenos și profesional">Prietenos și Profesional</option>
                <option value="formal">Formal</option>
                <option value="relaxat">Relaxat</option>
                <option value="entuziast">Entuziast</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Viteza vocii
              </label>
              <div className="flex items-center gap-4">
                <input 
                  type="range" 
                  min="0.5" 
                  max="2" 
                  step="0.1" 
                  defaultValue="1"
                  className="flex-1"
                />
                <span className="text-sm text-muted-foreground">Normal</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Salutul inițial
              </label>
              <textarea 
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                rows="3"
                defaultValue={aiConfig.greeting}
              />
            </div>
          </div>
        </div>

        {/* Reservation Rules */}
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Reguli Rezervări
          </h3>
          <div className="space-y-4">
            {reservationRules.map((rule, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-accent rounded-lg">
                <span className="text-sm text-foreground">{rule.rule}</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked={rule.enabled} />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-card p-6 rounded-lg border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Notificări Staff
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notifications.map((notification, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-accent rounded-lg">
              <div className="flex items-center gap-3">
                {notification.type === 'email' && <Globe className="h-5 w-5 text-primary" />}
                {notification.type === 'sms' && <Bell className="h-5 w-5 text-secondary" />}
                {notification.type === 'push' && <Bell className="h-5 w-5 text-accent-foreground" />}
                {notification.type === 'sound' && <Volume2 className="h-5 w-5 text-destructive" />}
                <span className="text-sm text-foreground">{notification.title}</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked={notification.enabled} />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* System Status */}
      <div className="bg-card p-6 rounded-lg border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <SettingsIcon className="h-5 w-5" />
          Status Sistem
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-green-800">AI System Online</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-green-800">Database Connected</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-sm text-yellow-800">Backup in Progress</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings

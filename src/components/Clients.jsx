import { Database, History, Tag, Search, Plus, Phone, Mail, Calendar } from 'lucide-react'
import { useState } from 'react'
import ClientDrawer from './ClientDrawer'

const Clients = () => {
  const [activeTab, setActiveTab] = useState('database')
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [drawerMode, setDrawerMode] = useState('add') // 'add', 'edit', 'view'
  const [selectedClient, setSelectedClient] = useState(null)
  const [clientForm, setClientForm] = useState({
    name: '',
    phone: '',
    email: '',
    preferences: '',
    tags: ''
  })
  const clients = [
    {
      id: 1,
      name: 'Ana Ionescu',
      phone: '0739876543',
      email: 'ana.ionescu@email.com',
      totalReservations: 12,
      lastVisit: '2024-01-10',
      preferences: ['vegetarian', 'window-seat'],
      tags: ['VIP', 'regular']
    },
    {
      id: 2,
      name: 'Mihai Georgescu',
      phone: '0745678901',
      email: 'mihai.georgescu@email.com',
      totalReservations: 8,
      lastVisit: '2024-01-12',
      preferences: ['wine-pairing', 'quiet-table'],
      tags: ['business']
    },
    {
      id: 3,
      name: 'Familia Popescu',
      phone: '0721234567',
      email: 'popescu.family@email.com',
      totalReservations: 25,
      lastVisit: '2024-01-14',
      preferences: ['family-friendly', 'kids-menu'],
      tags: ['family', 'regular']
    }
  ]

  const clientHistory = [
    {
      date: '2024-01-14',
      client: 'Familia Popescu',
      action: 'Rezervare confirmată',
      details: '4 persoane, masa 12, ora 19:30'
    },
    {
      date: '2024-01-12',
      client: 'Mihai Georgescu',
      action: 'Rezervare anulată',
      details: '6 persoane, masa 15, ora 20:15'
    },
    {
      date: '2024-01-10',
      client: 'Ana Ionescu',
      action: 'Vizită completată',
      details: '2 persoane, masa 8, ora 20:00'
    }
  ]

  const getTagColor = (tag) => {
    switch (tag) {
      case 'VIP': return 'bg-purple-100 text-purple-800'
      case 'regular': return 'bg-green-100 text-green-800'
      case 'family': return 'bg-blue-100 text-blue-800'
      case 'business': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const openDrawer = (mode, client = null) => {
    setDrawerMode(mode)
    setSelectedClient(client)
    if (mode === 'edit' || mode === 'view') {
      setClientForm({
        name: client.name || '',
        phone: client.phone || '',
        email: client.email || '',
        preferences: Array.isArray(client.preferences) ? client.preferences.join(', ') : client.preferences || '',
        tags: Array.isArray(client.tags) ? client.tags[0] || '' : client.tags || ''
      })
    } else {
      setClientForm({
        name: '',
        phone: '',
        email: '',
        preferences: '',
        tags: ''
      })
    }
    setIsDrawerOpen(true)
  }

  const closeDrawer = () => {
    setIsDrawerOpen(false)
    setSelectedClient(null)
    setClientForm({
      name: '',
      phone: '',
      email: '',
      preferences: '',
      tags: ''
    })
  }

  const handleFormChange = (field, value) => {
    setClientForm(prev => ({
      ...prev,
      [field]: value
    }))
  }


  const handleSave = () => {
    // Here you would typically save to your backend
    console.log('Saving client:', clientForm)
    closeDrawer()
  }

  const handleEdit = () => {
    setDrawerMode('edit')
  }

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex justify-between items-center">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('database')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
              activeTab === 'database'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            }`}
          >
            <Database className="h-4 w-4" />
            Bază de Date Clienți
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
              activeTab === 'history'
                ? 'bg-primary text-primary-foreground'
                : 'bg-accent text-accent-foreground hover:bg-accent/80'
            }`}
          >
            <History className="h-4 w-4" />
            Istoric Rezervări
          </button>
        </div>
        <button 
          onClick={() => openDrawer('add')}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-4 w-4" />
          {activeTab === 'database' && 'Adaugă Client'}
          {activeTab === 'history' && 'Adaugă Intrare'}
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-card p-4 rounded-lg border border-border">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={
                activeTab === 'database' ? 'Caută clienți...' :
                'Caută în istoric...'
              }
              className="w-full pl-10 pr-4 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          {activeTab === 'database' && (
            <select className="px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
              <option>Toate tag-urile</option>
              <option>VIP</option>
              <option>Regular</option>
              <option>Family</option>
              <option>Business</option>
            </select>
          )}
          {activeTab === 'history' && (
            <select className="px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
              <option>Toate acțiunile</option>
              <option>Rezervări confirmate</option>
              <option>Rezervări anulate</option>
              <option>Vizite completate</option>
              <option>Modificări</option>
            </select>
          )}
        </div>
      </div>

      {/* Content based on active tab */}
      {activeTab === 'database' && (
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="p-6 border-b border-border">
            <h3 className="text-lg font-semibold text-foreground">Baza de Date Clienți</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-accent">
                <tr>
                  <th className="text-left p-4 text-sm font-medium text-foreground">Nume</th>
                  <th className="text-left p-4 text-sm font-medium text-foreground">Contact</th>
                  <th className="text-left p-4 text-sm font-medium text-foreground">Rezervări</th>
                  <th className="text-left p-4 text-sm font-medium text-foreground">Ultima Vizită</th>
                  <th className="text-left p-4 text-sm font-medium text-foreground">Tag-uri</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((client) => (
                  <tr 
                    key={client.id} 
                    className="border-b border-border hover:bg-accent/50 transition-colors cursor-pointer"
                    onClick={() => openDrawer('view', client)}
                  >
                    <td className="p-4">
                      <div className="font-medium text-foreground">{client.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {Array.isArray(client.preferences) ? client.preferences.join(', ') : client.preferences || 'Fără preferințe'}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        {client.phone}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="h-4 w-4" />
                        {client.email}
                      </div>
                    </td>
                    <td className="p-4 text-foreground">{client.totalReservations}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        {client.lastVisit}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {(() => {
                          const tags = Array.isArray(client.tags) ? client.tags : [client.tags].filter(Boolean)
                          return tags.length > 0 ? tags.map((tag, index) => (
                            <span key={index} className={`px-2 py-1 rounded-full text-xs font-medium ${getTagColor(tag)}`}>
                              {tag}
                            </span>
                          )) : (
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                              Fără categorie
                            </span>
                          )
                        })()}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
            <History className="h-5 w-5" />
            Istoric Rezervări
          </h3>
          <div className="space-y-4">
            {clientHistory.map((entry, index) => (
              <div key={index} className="p-4 bg-accent rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-medium text-foreground">{entry.client}</div>
                    <div className="text-sm text-muted-foreground">{entry.action}</div>
                    <div className="text-sm text-muted-foreground mt-1">{entry.details}</div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {new Date(entry.date).toLocaleDateString('ro-RO')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Client Drawer */}
      <ClientDrawer
        isOpen={isDrawerOpen}
        mode={drawerMode}
        selectedClient={selectedClient}
        clientForm={clientForm}
        onClose={closeDrawer}
        onFormChange={handleFormChange}
        onSave={handleSave}
        onEdit={handleEdit}
      />

    </div>
  )
}

export default Clients

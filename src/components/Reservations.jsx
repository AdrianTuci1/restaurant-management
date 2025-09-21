import { Calendar, Plus, List, Clock, Users, Phone } from 'lucide-react'
import { useState } from 'react'
import ReservationDrawer from './ReservationDrawer'

const Reservations = () => {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerMode, setDrawerMode] = useState('add') // 'add' or 'view'
  const [selectedReservation, setSelectedReservation] = useState(null)

  const reservations = [
    {
      id: 1,
      time: '19:30',
      date: '2024-01-15',
      name: 'Familia Popescu',
      guests: 4,
      table: '12',
      phone: '0721234567',
      status: 'confirmed',
      source: 'ai-call'
    },
    {
      id: 2,
      time: '20:00',
      date: '2024-01-15',
      name: 'Ana Ionescu',
      guests: 2,
      table: '8',
      phone: '0739876543',
      status: 'pending',
      source: 'manual'
    },
    {
      id: 3,
      time: '20:15',
      date: '2024-01-15',
      name: 'Mihai Georgescu',
      guests: 6,
      table: '15',
      phone: '0745678901',
      status: 'confirmed',
      source: 'online'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getSourceIcon = (source) => {
    switch (source) {
      case 'ai-call': return <Phone className="h-4 w-4" />
      case 'manual': return <Plus className="h-4 w-4" />
      case 'online': return <Calendar className="h-4 w-4" />
      default: return <Calendar className="h-4 w-4" />
    }
  }

  const handleAddReservation = () => {
    setDrawerMode('add')
    setSelectedReservation(null)
    setDrawerOpen(true)
  }

  const handleViewReservation = (reservation) => {
    setDrawerMode('view')
    setSelectedReservation(reservation)
    setDrawerOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex justify-between items-center">
        <div className="flex gap-4">
          <button 
            onClick={handleAddReservation}
            className="flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded-md hover:bg-accent/80 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Adăugare Manuală
          </button>
        </div>
      </div>

      {/* Reservations Table */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Rezervări de Astăzi</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-accent">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-foreground">Ora</th>
                <th className="text-left p-4 text-sm font-medium text-foreground">Nume</th>
                <th className="text-left p-4 text-sm font-medium text-foreground">Persoane</th>
                <th className="text-left p-4 text-sm font-medium text-foreground">Masă</th>
                <th className="text-left p-4 text-sm font-medium text-foreground">Telefon</th>
                <th className="text-left p-4 text-sm font-medium text-foreground">Status</th>
                <th className="text-left p-4 text-sm font-medium text-foreground">Sursă</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => (
                <tr 
                  key={reservation.id} 
                  onClick={() => handleViewReservation(reservation)}
                  className="border-b border-border hover:bg-accent/50 transition-colors cursor-pointer"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      {reservation.time}
                    </div>
                  </td>
                  <td className="p-4 font-medium text-foreground">{reservation.name}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      {reservation.guests}
                    </div>
                  </td>
                  <td className="p-4 text-foreground">Masa {reservation.table}</td>
                  <td className="p-4 text-foreground">{reservation.phone}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}>
                      {reservation.status === 'confirmed' ? 'Confirmată' :
                       reservation.status === 'pending' ? 'În așteptare' : 'Anulată'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {getSourceIcon(reservation.source)}
                      <span className="text-sm text-muted-foreground">
                        {reservation.source === 'ai-call' ? 'Apel AI' :
                         reservation.source === 'manual' ? 'Manual' : 'Online'}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ReservationDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        mode={drawerMode}
        reservation={selectedReservation}
      />
    </div>
  )
}

export default Reservations

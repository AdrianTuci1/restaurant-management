import { Phone, Clock, User, ClipboardCheck, Check, Clock2 } from 'lucide-react'
import { useState } from 'react'
import CallDetailsModal from './CallDetailsModal'

const AICalls = () => {
  const [selectedCall, setSelectedCall] = useState(null)
  const calls = [
    {
      id: 1,
      timestamp: '2024-01-15 19:30',
      duration: '3:45',
      caller: '0721234567',
      status: 'completed',
      result: 'rezervare_confirmata',
      transcript: 'Bună seara! Aș vrea să fac o rezervare pentru 4 persoane la ora 20:00...',
      recording: true
    },
    {
      id: 2,
      timestamp: '2024-01-15 18:45',
      duration: '2:15',
      caller: '0739876543',
      status: 'completed',
      result: 'rezervare_anulata',
      transcript: 'Salut, vreau să anulez rezervarea de la ora 19:30 pentru Ana Ionescu...',
      recording: true
    },
    {
      id: 3,
      timestamp: '2024-01-15 17:20',
      duration: '4:20',
      caller: '0745678901',
      status: 'completed',
      result: 'informatii_meniu',
      transcript: 'Bună ziua! Aș vrea să știu ce feluri de mâncare aveți astăzi...',
      recording: true
    }
  ]

  const stats = [
    { label: 'Apeluri Astăzi', value: '156', change: '+12%', icon: <Phone /> },
    { label: 'Durata Medie', value: '3:24', change: '-5%', icon: <Clock2 /> },
    { label: 'Rezervări Confirmate', value: '89', change: '+8%', icon: <Check /> },
    { label: 'Rata de Succes', value: '94%', change: '+2%', icon: <ClipboardCheck /> }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'failed': return 'bg-red-100 text-red-800'
      case 'in_progress': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getResultColor = (result) => {
    switch (result) {
      case 'rezervare_confirmata': return 'bg-green-100 text-green-800'
      case 'rezervare_anulata': return 'bg-red-100 text-red-800'
      case 'informatii_meniu': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getResultText = (result) => {
    switch (result) {
      case 'rezervare_confirmata': return 'Rezervare Confirmată'
      case 'rezervare_anulata': return 'Rezervare Anulată'
      case 'informatii_meniu': return 'Informații Meniu'
      default: return 'Altele'
    }
  }

  const openCallModal = (call) => {
    setSelectedCall(call)
  }

  const closeCallModal = () => {
    setSelectedCall(null)
  }

  return (
    <div className="space-y-6">

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-green-600">{stat.change}</p>
              </div>
              <div className='h-8 w-8 text-primary'>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Calls Log */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Log Apeluri Recente</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-accent">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-foreground">Timp</th>
                <th className="text-left p-4 text-sm font-medium text-foreground">Apelant</th>
                <th className="text-left p-4 text-sm font-medium text-foreground">Durată</th>
                <th className="text-left p-4 text-sm font-medium text-foreground">Rezultat</th>
              </tr>
            </thead>
            <tbody>
              {calls.map((call) => (
                <tr 
                  key={call.id} 
                  className="border-b border-border hover:bg-accent/50 transition-colors cursor-pointer"
                  onClick={() => openCallModal(call)}
                >
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      {call.timestamp}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      {call.caller}
                    </div>
                  </td>
                  <td className="p-4 text-foreground">{call.duration}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getResultColor(call.result)}`}>
                      {getResultText(call.result)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Call Details Modal */}
      <CallDetailsModal 
        call={selectedCall}
        isOpen={!!selectedCall}
        onClose={closeCallModal}
      />
    </div>
  )
}

export default AICalls

import { Calendar, Users, Phone, TrendingUp, Clock, AlertCircle } from 'lucide-react'

const Dashboard = () => {
  const stats = [
    {
      title: 'Rezervări Astăzi',
      value: '24',
      change: '+12%',
      changeType: 'positive',
      icon: Calendar
    },
    {
      title: 'Mese Ocupate',
      value: '18/25',
      change: '72%',
      changeType: 'neutral',
      icon: Users
    },
    {
      title: 'Apeluri AI',
      value: '156',
      change: '+8%',
      changeType: 'positive',
      icon: Phone
    },
    {
      title: 'Ocupare Medie',
      value: '68%',
      change: '+5%',
      changeType: 'positive',
      icon: TrendingUp
    }
  ]

  const recentReservations = [
    { time: '19:30', name: 'Familia Popescu', guests: 4, table: '12' },
    { time: '20:00', name: 'Ana Ionescu', guests: 2, table: '8' },
    { time: '20:15', name: 'Mihai Georgescu', guests: 6, table: '15' },
    { time: '20:30', name: 'Elena Dumitrescu', guests: 3, table: '5' },
  ]

  const alerts = [
    { type: 'warning', message: 'Rezervare pentru masa 12 întârzie cu 15 minute' },
    { type: 'info', message: '3 noi apeluri AI în ultimele 30 minute' },
    { type: 'success', message: 'Capacitatea de seară este optimă' }
  ]

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className={`text-sm ${
                    stat.changeType === 'positive' ? 'text-green-600' : 
                    stat.changeType === 'negative' ? 'text-red-600' : 'text-muted-foreground'
                  }`}>
                    {stat.change}
                  </p>
                </div>
                <Icon className="h-8 w-8 text-primary" />
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Reservations */}
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Rezervări Următoare
          </h3>
          <div className="space-y-3">
            {recentReservations.map((reservation, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-accent rounded-md">
                <div>
                  <p className="font-medium text-foreground">{reservation.name}</p>
                  <p className="text-sm text-muted-foreground">{reservation.guests} persoane</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground">{reservation.time}</p>
                  <p className="text-sm text-muted-foreground">Masa {reservation.table}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            Notificări
          </h3>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <div key={index} className={`p-3 rounded-md border-l-4 ${
                alert.type === 'warning' ? 'bg-yellow-50 border-yellow-400 text-yellow-800' :
                alert.type === 'info' ? 'bg-blue-50 border-blue-400 text-blue-800' :
                'bg-green-50 border-green-400 text-green-800'
              }`}>
                <p className="text-sm">{alert.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

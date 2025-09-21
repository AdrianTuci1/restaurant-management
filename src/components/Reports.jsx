import { BarChart3, TrendingUp, TrendingDown, Brain, Calendar, Users, Phone, Target } from 'lucide-react'

const Reports = () => {
  const kpis = [
    {
      title: 'Ocupare Medie',
      value: '68%',
      change: '+5%',
      changeType: 'positive',
      icon: TrendingUp,
      description: 'Față de luna trecută'
    },
    {
      title: 'No-Shows',
      value: '8%',
      change: '-2%',
      changeType: 'positive',
      icon: TrendingDown,
      description: 'Rata de absențe'
    },
    {
      title: 'Rezervări AI',
      value: '78%',
      change: '+12%',
      changeType: 'positive',
      icon: Phone,
      description: 'Prin apeluri AI'
    },
    {
      title: 'Satisfacție Clienți',
      value: '4.7/5',
      change: '+0.2',
      changeType: 'positive',
      icon: Target,
      description: 'Rating mediu'
    }
  ]

  const predictions = [
    {
      period: 'Săptămâna viitoare',
      occupancy: '72%',
      trend: 'up',
      factors: ['Concert în zonă', 'Ziua mamei']
    },
    {
      period: 'Luna viitoare',
      occupancy: '65%',
      trend: 'stable',
      factors: ['Sezon turistic', 'Evenimente corporative']
    },
    {
      period: 'Trimestrul viitor',
      occupancy: '70%',
      trend: 'up',
      factors: ['Sezonul de vară', 'Festivaluri locale']
    }
  ]

  const occupancyData = [
    { day: 'Luni', occupancy: 45 },
    { day: 'Marți', occupancy: 62 },
    { day: 'Miercuri', occupancy: 58 },
    { day: 'Joi', occupancy: 71 },
    { day: 'Vineri', occupancy: 85 },
    { day: 'Sâmbătă', occupancy: 92 },
    { day: 'Duminică', occupancy: 78 }
  ]

  const sourceData = [
    { source: 'Apeluri AI', percentage: 45, count: 89 },
    { source: 'Online', percentage: 30, count: 59 },
    { source: 'Manual', percentage: 15, count: 30 },
    { source: 'Altele', percentage: 10, count: 20 }
  ]

  return (
    <div className="space-y-6">

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon
          return (
            <div key={index} className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{kpi.title}</p>
                  <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
                  <p className={`text-sm ${
                    kpi.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {kpi.change} {kpi.description}
                  </p>
                </div>
                <Icon className="h-8 w-8 text-primary" />
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Occupancy Chart */}
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Ocupare Săptămânală
          </h3>
          <div className="space-y-4">
            {occupancyData.map((data, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-16 text-sm text-muted-foreground">{data.day}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-accent rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${data.occupancy}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-foreground w-12 text-right">
                      {data.occupancy}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reservation Sources */}
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Users className="h-5 w-5" />
            Sursa Rezervărilor
          </h3>
          <div className="space-y-4">
            {sourceData.map((source, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-20 text-sm text-muted-foreground">{source.source}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-accent rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${source.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-foreground w-16 text-right">
                      {source.percentage}% ({source.count})
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Predictions */}
      <div className="bg-card p-6 rounded-lg border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Brain className="h-5 w-5" />
          Predicții AI
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {predictions.map((prediction, index) => (
            <div key={index} className="p-4 bg-accent rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-foreground">{prediction.period}</h4>
                <div className={`flex items-center gap-1 text-sm ${
                  prediction.trend === 'up' ? 'text-green-600' : 
                  prediction.trend === 'down' ? 'text-red-600' : 'text-muted-foreground'
                }`}>
                  {prediction.trend === 'up' ? <TrendingUp className="h-4 w-4" /> :
                   prediction.trend === 'down' ? <TrendingDown className="h-4 w-4" /> :
                   <div className="h-4 w-4 bg-muted-foreground rounded" />}
                  {prediction.occupancy}
                </div>
              </div>
              <div className="space-y-1">
                {prediction.factors.map((factor, factorIndex) => (
                  <div key={factorIndex} className="text-sm text-muted-foreground">
                    • {factor}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Reports

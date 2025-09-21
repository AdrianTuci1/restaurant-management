import { Phone, Play, Pause, RotateCcw, RotateCw, MoreHorizontal, Info, MessageSquare, X, User, Clock, Calendar } from 'lucide-react'
import { useState } from 'react'

const CallDetailsModal = ({ call, isOpen, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [activeTab, setActiveTab] = useState('overview')

  if (!isOpen || !call) return null

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-950'
      case 'failed': return 'bg-red-100 text-red-950'
      case 'in_progress': return 'bg-yellow-100 text-yellow-950'
      default: return 'bg-gray-100 text-gray-950'
    }
  }

  const getResultColor = (result) => {
    switch (result) {
      case 'rezervare_confirmata': return 'bg-green-100 text-green-950'
      case 'rezervare_anulata': return 'bg-red-100 text-red-950'
      case 'informatii_meniu': return 'bg-blue-100 text-blue-950'
      default: return 'bg-gray-100 text-gray-950'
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

  const getCallSummary = (call) => {
    switch (call.result) {
      case 'rezervare_confirmata':
        return `Apelantul ${call.caller} a contactat restaurantul pentru a face o rezervare. Agentul AI a preluat apelul și a gestionat cu succes cererea de rezervare. Informațiile au fost colectate și procesate automat, iar rezervarea a fost confirmată în sistem. Apelantul a fost informat despre detaliile rezervării și a primit confirmarea.`
      
      case 'rezervare_anulata':
        return `Apelantul ${call.caller} a contactat restaurantul pentru a anula o rezervare existentă. Agentul AI a identificat cererea de anulare și a procesat solicitarea. Rezervarea a fost anulată cu succes în sistem, iar apelantul a fost informat despre anulare și orice politici de rambursare aplicabile.`
      
      case 'informatii_meniu':
        return `Apelantul ${call.caller} a solicitat informații despre meniul restaurantului. Agentul AI a furnizat detalii complete despre preparatele disponibile, ingrediente, prețuri și opțiuni speciale. Au fost discutate și preferințele alimentare ale clientului, inclusiv restricții dietetice sau alergii.`
      
      default:
        return `Apelantul ${call.caller} a contactat restaurantul pentru o solicitare generală. Agentul AI a gestionat conversația și a furnizat asistență conform cererii clientului.`
    }
  }

  const getDetailedTranscript = (call) => {
    switch (call.result) {
      case 'rezervare_confirmata':
        return `AI: Bună seara! Vă mulțumim că ați contactat restaurantul nostru. Cu ce vă pot ajuta astăzi?

CLIENT: Bună seara! Aș vrea să fac o rezervare pentru 4 persoane la ora 20:00, vineri seara.

AI: Excelent! Vineri seara la ora 20:00 pentru 4 persoane. Pentru a finaliza rezervarea, am nevoie de câteva informații. Cum vă numiți?

CLIENT: Numele meu este Ana Ionescu.

AI: Mulțumim, doamnă Ionescu. Și numărul dvs. de telefon pentru confirmare?

CLIENT: 0721234567

AI: Perfect! Rezervarea a fost înregistrată cu succes. Aveți o masă rezervată pentru vineri, 19 ianuarie, la ora 20:00 pentru 4 persoane. Vă vom contacta pentru confirmare cu o oră înainte. Aveți vreo preferință pentru locația mesei sau restricții alimentare?

CLIENT: Nu, mulțumesc. Totul este în regulă.

AI: Excelent! Rezervarea dvs. este confirmată. Vă așteptăm cu plăcere vineri seara! La revedere!

CLIENT: Mulțumesc foarte mult! La revedere!`

      case 'rezervare_anulata':
        return `AI: Bună ziua! Restaurantul nostru vă salută. Cu ce vă pot ajuta?

CLIENT: Bună! Am o rezervare pentru Ana Ionescu la ora 19:30 și aș vrea să o anulez.

AI: Îmi pare rău să aud că doriți să anulați rezervarea. Pot să caut rezervarea pentru Ana Ionescu la ora 19:30. Pentru a confirma identitatea, pot să îmi spuneți numărul de telefon asociat cu rezervarea?

CLIENT: Da, este 0721234567.

AI: Mulțumim pentru confirmare. Am găsit rezervarea și o voi anula imediat. Rezervarea pentru Ana Ionescu la ora 19:30 a fost anulată cu succes. Înțeleg că planurile se pot schimba și apreciem că ne-ați anunțat.

CLIENT: Mulțumesc pentru înțelegere. Este posibil să fac o nouă rezervare săptămâna viitoare?

AI: Desigur! Suntem aici pentru a vă ajuta cu orice rezervare nouă. Ne puteți contacta oricând. Vă mulțumim că ați ales restaurantul nostru și sperăm să vă vedem din nou curând!

CLIENT: Perfect! Mulțumesc foarte mult!

AI: Cu plăcere! La revedere și vă așteptăm săptămâna viitoare!`

      case 'informatii_meniu':
        return `AI: Bună ziua! Restaurantul nostru vă salută. Cu ce vă pot ajuta astăzi?

CLIENT: Bună ziua! Aș vrea să știu ce feluri de mâncare aveți astăzi și care sunt prețurile.

AI: Desigur! Astăzi avem o selecție variată de preparate. Pentru antreuri, avem ciorbă de legume la 15 lei, supă de pui la 18 lei, și salată grecească la 22 lei. La felul principal, avem friptură de porc cu cartofi la 35 lei, pui la grătar cu orez la 28 lei, și paste carbonara la 25 lei. Aveți vreo preferință specială sau restricții alimentare?

CLIENT: Sună foarte bine! Aveți ceva pentru vegetarieni?

AI: Absolut! Avem o selecție excelentă de preparate vegetariene. Recomand salata de quinoa cu legume la 26 lei, risotto cu ciuperci la 24 lei, și ratatouille la 22 lei. De asemenea, toate salatele noastre pot fi adaptate pentru vegetarieni.

CLIENT: Perfect! Și pentru deserturi?

AI: Pentru deserturi avem tiramisu la 18 lei, panna cotta la 16 lei, și tort de ciocolată la 20 lei. De asemenea, avem o selecție de înghețate artizanale la 12 lei.

CLIENT: Mulțumesc pentru informații! Sunt foarte utile.

AI: Cu plăcere! Sperăm să vă vedem curând la restaurant! Aveți alte întrebări?

CLIENT: Nu, mulțumesc foarte mult! La revedere!

AI: La revedere și vă așteptăm cu plăcere!`

      default:
        return call.transcript
    }
  }

  return (
    <div className="fixed inset-0 z-50" style={{ top: 0, left: 0, right: 0, bottom: 0, margin: 0, padding: 0 }}>
      {/* Backdrop */}
      <div 
        className="absolute bg-black/50" 
        style={{ top: 0, left: 0, right: 0, bottom: 0, margin: 0, padding: 0 }}
        onClick={onClose} 
      />
      
      {/* Modal Panel */}
      <div className="fixed inset-y-0 right-0 h-full w-full max-w-4xl bg-background border-l border-border shadow-lg animate-in slide-in-from-right duration-400">
        <div className="h-full flex">
          {/* Main Content */}
          <div className="flex-1 px-6 overflow-hidden">
            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="pt-6 pb-4">
                <h2 className="text-lg font-medium text-foreground flex items-center gap-1">
                  <span className="mr-auto">Conversație cu Agentul AI</span>
                  <p className="text-sm text-muted-foreground font-normal cursor-pointer">
                    conv_{call.id}
                  </p>
                </h2>
              </div>

              {/* Audio Player */}
              <div className="space-y-4">
                {/* Waveform Placeholder */}
                <div className="relative w-full h-11 bg-accent/30 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full h-1 bg-primary/20 rounded-full"></div>
                  </div>
                </div>

                {/* Audio Controls */}
                <div className="flex gap-1 items-center">
                  <button
                    onClick={togglePlayPause}
                    className="relative inline-flex items-center justify-center h-9 w-9 bg-foreground text-background rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4 ml-0.5" />
                    )}
                  </button>
                  
                  <button className="px-2.5 h-9 w-12 bg-transparent text-foreground hover:bg-accent rounded-lg text-sm font-medium transition-colors">
                    1.0x
                  </button>
                  
                  <button className="h-9 w-9 bg-transparent text-foreground hover:bg-accent rounded-lg flex items-center justify-center transition-colors">
                    <RotateCcw className="h-4 w-4" />
                  </button>
                  
                  <button className="h-9 w-9 bg-transparent text-foreground hover:bg-accent rounded-lg flex items-center justify-center transition-colors">
                    <RotateCw className="h-4 w-4" />
                  </button>
                  
                  <p className="text-sm text-foreground font-normal ms-auto me-2">
                    {formatTime(currentTime)} / {call.duration}
                  </p>
                  
                  <button className="h-9 w-9 bg-background border border-border text-foreground hover:bg-accent rounded-lg flex items-center justify-center transition-colors">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Info Banner */}
              <div className="p-4 flex gap-1.5 text-sm font-medium rounded-xl bg-gray-100 text-foreground mt-4">
                <Info className="h-5 w-5 shrink-0" />
                <div className="px-1.5 mr-auto">
                  <p className="text-foreground font-normal text-sm">
                    Agentul AI a gestionat cu succes această conversație și a furnizat asistență de calitate pentru clientul nostru.
                  </p>
                </div>
              </div>

              {/* Tabs */}
              <div className="mt-4">
                <div className="flex border-b border-border">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`px-0 py-2 text-sm font-medium border-b-2 transition-colors ${
                      activeTab === 'overview'
                        ? 'border-foreground text-foreground'
                        : 'border-transparent text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Prezentare generală
                  </button>
                  <button
                    onClick={() => setActiveTab('transcription')}
                    className={`px-0 py-2 ml-6 text-sm font-medium border-b-2 transition-colors ${
                      activeTab === 'transcription'
                        ? 'border-foreground text-foreground'
                        : 'border-transparent text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Transcriere
                  </button>
                </div>
              </div>

              {/* Tab Content */}
              <div className="flex-1 overflow-y-auto -mr-6 pr-6 py-6">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <p className="text-sm text-foreground font-medium mb-2">Rezumat</p>
                      <p className="text-sm text-foreground font-normal">
                        {getCallSummary(call)}
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between border-t border-b border-border py-3">
                      <p className="text-sm text-foreground font-medium">Status apel</p>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(call.status)}`}>
                        {call.status === 'completed' ? 'Finalizat cu succes' : 'Eșuat'}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between border-b border-border py-3">
                      <p className="text-sm text-foreground font-medium cursor-pointer underline underline-offset-2 decoration-dotted decoration-muted-foreground">
                        Rezultat
                      </p>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getResultColor(call.result)}`}>
                        {getResultText(call.result)}
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === 'transcription' && (
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <MessageSquare className="h-4 w-4 text-primary" />
                      <h4 className="text-sm font-medium text-foreground">Transcript Conversație</h4>
                    </div>
                    <div className="bg-accent/30 p-4 rounded-lg border border-border">
                      <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                        {getDetailedTranscript(call)}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Metadata Sidebar */}
          <div className="w-80 shrink-0 border-l border-border p-6">
            <h2 className="text-lg font-medium text-foreground flex items-center gap-3 mb-6">
              <User className="h-5 w-5" />
              Informații Apel
            </h2>
            
            <div className="space-y-8">
              <div className="flex justify-between">
                <p className="text-sm text-foreground font-medium">Data</p>
                <p className="text-sm text-foreground font-normal">
                  {call.timestamp}
                </p>
              </div>
              
              <div className="flex justify-between">
                <p className="text-sm text-foreground font-medium cursor-pointer underline underline-offset-2 decoration-dotted decoration-muted-foreground">
                  Număr apelant
                </p>
                <p className="text-sm text-foreground font-normal">
                  {call.caller}
                </p>
              </div>
              
              <div className="flex justify-between">
                <p className="text-sm text-foreground font-medium">Durată apel</p>
                <p className="text-sm text-foreground font-normal">
                  {call.duration}
                </p>
              </div>
              
              <div className="flex justify-between">
                <p className="text-sm text-foreground font-medium">Rezultat</p>
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getResultColor(call.result)}`}>
                  {getResultText(call.result)}
                </span>
              </div>
              
              <div className="flex justify-between">
                <p className="text-sm text-foreground font-medium">Status</p>
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(call.status)}`}>
                  {call.status === 'completed' ? 'Finalizat' : 'Eșuat'}
                </span>
              </div>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-5 top-7 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            <X className="h-4 w-4 text-foreground opacity-50" />
            <span className="sr-only">Închide</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default CallDetailsModal

import { X, Calendar, Clock, Users, Phone, MapPin, Plus, Save, Edit, Trash2 } from 'lucide-react'
import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'

const ReservationDrawer = ({ isOpen, onClose, mode, reservation }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: 1,
    table: '',
    status: 'pending',
    source: 'manual'
  })

  useEffect(() => {
    if (mode === 'view' && reservation) {
      setFormData({
        name: reservation.name || '',
        phone: reservation.phone || '',
        date: reservation.date || '',
        time: reservation.time || '',
        guests: reservation.guests || 1,
        table: reservation.table || '',
        status: reservation.status || 'pending',
        source: reservation.source || 'manual'
      })
    } else if (mode === 'add') {
      setFormData({
        name: '',
        phone: '',
        date: new Date().toISOString().split('T')[0],
        time: '',
        guests: 1,
        table: '',
        status: 'pending',
        source: 'manual'
      })
    }
  }, [mode, reservation, isOpen])

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSave = () => {
    // TODO: Implement save logic
    console.log('Saving reservation:', formData)
    onClose()
  }

  const handleDelete = () => {
    // TODO: Implement delete logic
    console.log('Deleting reservation:', reservation?.id)
    onClose()
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case 'confirmed': return 'Confirmată'
      case 'pending': return 'În așteptare'
      case 'cancelled': return 'Anulată'
      default: return status
    }
  }

  const getSourceLabel = (source) => {
    switch (source) {
      case 'ai-call': return 'Apel AI'
      case 'manual': return 'Manual'
      case 'online': return 'Online'
      default: return source
    }
  }

  if (!isOpen) return null

  const drawerContent = (
    <div className="fixed inset-0 z-[9999] overflow-hidden">
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
        style={{ top: 0, left: 0, right: 0, bottom: 0, position: 'fixed' }}
      />
      
      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-[400px] bg-background border-l border-border z-10 transform transition-transform duration-300 ease-in-out flex flex-col shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-background">
          <h2 className="text-lg font-semibold text-foreground">
            {mode === 'add' ? 'Adăugare Rezervare' : 'Detalii Rezervare'}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-accent rounded-md transition-colors"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
          {/* Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Nume</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Introduceți numele"
              readOnly={mode === 'view'}
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Telefon</label>
            <div className="relative">
              <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-border rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="0721234567"
                readOnly={mode === 'view'}
              />
            </div>
          </div>

          {/* Date */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Data</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-border rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                readOnly={mode === 'view'}
              />
            </div>
          </div>

          {/* Time */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Ora</label>
            <div className="relative">
              <Clock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="time"
                value={formData.time}
                onChange={(e) => handleInputChange('time', e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-border rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                readOnly={mode === 'view'}
              />
            </div>
          </div>

          {/* Guests */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Numărul de persoane</label>
            <div className="relative">
              <Users className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="number"
                min="1"
                max="20"
                value={formData.guests}
                onChange={(e) => handleInputChange('guests', parseInt(e.target.value) || 1)}
                className="w-full pl-10 pr-3 py-2 border border-border rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                readOnly={mode === 'view'}
              />
            </div>
          </div>

          {/* Table */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Masa</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={formData.table}
                onChange={(e) => handleInputChange('table', e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-border rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Numărul mesei"
                readOnly={mode === 'view'}
              />
            </div>
          </div>

          {/* Status */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Status</label>
            {mode === 'view' ? (
              <div>
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(formData.status)}`}>
                  {getStatusLabel(formData.status)}
                </span>
              </div>
            ) : (
              <select
                value={formData.status}
                onChange={(e) => handleInputChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="pending">În așteptare</option>
                <option value="confirmed">Confirmată</option>
                <option value="cancelled">Anulată</option>
              </select>
            )}
          </div>

          {/* Source (only in view mode) */}
          {mode === 'view' && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Sursă</label>
              <div className="text-sm text-muted-foreground">
                {getSourceLabel(formData.source)}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="border-t border-border p-4 bg-background">
          {mode === 'add' ? (
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm"
              >
                <Plus className="h-4 w-4" />
                Adaugă
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm"
              >
                <Save className="h-4 w-4" />
                Salvează
              </button>
              <button
                onClick={handleDelete}
                className="flex items-center justify-center gap-2 px-3 py-2 bg-destructive text-destructive-foreground rounded-md hover:bg-destructive/90 transition-colors text-sm"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )

  return createPortal(drawerContent, document.body)
}

export default ReservationDrawer

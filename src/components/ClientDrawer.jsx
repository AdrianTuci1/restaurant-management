import { X, Save, Edit } from 'lucide-react'
import { createPortal } from 'react-dom'

const ClientDrawer = ({ 
  isOpen, 
  mode, 
  selectedClient, 
  clientForm, 
  onClose, 
  onFormChange, 
  onSave, 
  onEdit 
}) => {
  if (!isOpen) return null

  const drawerContent = (
    <div className="fixed inset-0 z-50" style={{ top: 0, left: 0, right: 0, bottom: 0, position: 'fixed' }}>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
        style={{ top: 0, left: 0, right: 0, bottom: 0, position: 'fixed' }}
      />
      
      {/* Drawer */}
      <div className="absolute right-0 top-0 h-full w-[400px] bg-card border-l border-border shadow-lg flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">
            {mode === 'add' && 'Adaugă Client Nou'}
            {mode === 'edit' && 'Editează Client'}
            {mode === 'view' && 'Detalii Client'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-accent rounded-md transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Nume complet *
              </label>
              <input
                type="text"
                value={clientForm.name}
                onChange={(e) => onFormChange('name', e.target.value)}
                disabled={mode === 'view'}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Introdu numele clientului"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Telefon *
              </label>
              <input
                type="tel"
                value={clientForm.phone}
                onChange={(e) => onFormChange('phone', e.target.value)}
                disabled={mode === 'view'}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Ex: 0739876543"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                value={clientForm.email}
                onChange={(e) => onFormChange('email', e.target.value)}
                disabled={mode === 'view'}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="client@email.com"
              />
            </div>
          </div>

          {/* Preferences */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-foreground">Preferințe</h3>
            <div>
              <textarea
                value={Array.isArray(clientForm.preferences) ? clientForm.preferences.join(', ') : clientForm.preferences || ''}
                onChange={(e) => onFormChange('preferences', e.target.value)}
                disabled={mode === 'view'}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50 disabled:cursor-not-allowed resize-none"
                placeholder="Ex: vegetarian, loc lângă fereastră, meniu pentru copii"
                rows={3}
              />
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-foreground">Tag-uri</h3>
            <div>
              <select
                value={Array.isArray(clientForm.tags) ? clientForm.tags[0] || '' : clientForm.tags || ''}
                onChange={(e) => onFormChange('tags', e.target.value)}
                disabled={mode === 'view'}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="">Selectează categoria</option>
                <option value="VIP">VIP</option>
                <option value="regular">Client regulat</option>
                <option value="family">Familie</option>
                <option value="business">Business</option>
              </select>
            </div>
          </div>

          {/* Client Stats (View Mode Only) */}
          {mode === 'view' && selectedClient && (
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-foreground">Statistici</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-accent rounded-md">
                  <div className="text-2xl font-bold text-foreground">
                    {selectedClient.totalReservations}
                  </div>
                  <div className="text-sm text-muted-foreground">Rezervări totale</div>
                </div>
                <div className="p-3 bg-accent rounded-md">
                  <div className="text-sm font-medium text-foreground">
                    {selectedClient.lastVisit}
                  </div>
                  <div className="text-sm text-muted-foreground">Ultima vizită</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border">
          <div className="flex gap-3">
            {mode === 'view' && (
              <button
                onClick={onEdit}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              >
                <Edit className="h-4 w-4" />
                Editează
              </button>
            )}
            {mode !== 'view' && (
              <button
                onClick={onSave}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              >
                <Save className="h-4 w-4" />
                {mode === 'add' ? 'Adaugă Client' : 'Salvează'}
              </button>
            )}
            <button
              onClick={onClose}
              className="px-4 py-2 border border-input rounded-md hover:bg-accent transition-colors"
            >
              Anulează
            </button>
          </div>
        </div>
      </div>
    </div>
  )
  return createPortal(drawerContent, document.body)
}

export default ClientDrawer

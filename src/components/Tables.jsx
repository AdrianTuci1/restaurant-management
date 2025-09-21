import { Map, Brain, AlertTriangle, Users, Clock, CreditCard, Plus, CheckCircle, X } from 'lucide-react'
import { useState } from 'react'
import PaymentModal from './PaymentModal'
import ViewBillModal from './ViewBillModal'
import AddProductsModal from './AddProductsModal'

const Tables = () => {
  // Generăm 24 de mese cu date variate
  const generateTables = () => {
    const capacities = [2, 2, 4, 4, 4, 6, 6, 8, 2, 2, 4, 4, 6, 6, 8, 2, 2, 4, 4, 6, 6, 8, 4, 4]
    const statuses = ['occupied', 'available', 'occupied', 'reserved', 'available', 'occupied', 'maintenance', 'occupied', 'available', 'occupied', 'reserved', 'available', 'occupied', 'available', 'occupied', 'reserved', 'available', 'occupied', 'available', 'occupied', 'available', 'occupied', 'available', 'occupied']
    const reservations = ['Ana Ionescu', null, 'Mihai Georgescu', 'Elena Dumitrescu', null, 'Familia Popescu', null, 'Maria Radu', null, 'Andrei Pop', 'Ioana Marin', null, 'Cristian Stoica', null, 'Laura Dumitru', 'Alexandru Ionescu', null, 'Roxana Popescu', null, 'Dragos Radu', null, 'Simona Georgescu', null, 'Mihai Dumitrescu']
    const times = ['20:00', null, '20:15', '20:30', null, '19:30', null, '19:45', null, '21:00', '20:45', null, '21:15', null, '19:15', '20:00', null, '21:30', null, '20:15', null, '19:45', null, '21:00']
    
    return Array.from({ length: 24 }, (_, i) => ({
      id: i + 1,
      capacity: capacities[i],
      status: statuses[i],
      reservation: reservations[i],
      time: times[i],
      selected: false
    }))
  }

  const [tables, setTables] = useState(generateTables())
  const [selectedTable, setSelectedTable] = useState(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showViewBillModal, setShowViewBillModal] = useState(false)
  const [showAddProductsModal, setShowAddProductsModal] = useState(false)

  // Funcții pentru gestionarea selecției
  const selectTable = (tableId) => {
    setTables(prev => prev.map(table => ({
      ...table,
      selected: table.id === tableId ? !table.selected : false
    })))
    
    setSelectedTable(prev => prev === tableId ? null : tableId)
  }

  const clearSelection = () => {
    setTables(prev => prev.map(table => ({ ...table, selected: false })))
    setSelectedTable(null)
  }

  // Funcții pentru gestionarea modalelor
  const handlePayment = () => {
    if (selectedTable) {
      setShowPaymentModal(true)
    }
  }

  const handleViewBill = () => {
    if (selectedTable) {
      setShowViewBillModal(true)
    }
  }


  const handleNewBill = () => {
    setShowAddProductsModal(true)
  }

  const getSelectedTableData = () => {
    return tables.find(t => t.id === selectedTable)
  }

  const getStatusColor = (status, selected) => {
    const baseColors = {
      'available': 'bg-green-100 text-green-800 border-green-200',
      'occupied': 'bg-red-100 text-red-800 border-red-200',
      'reserved': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'maintenance': 'bg-gray-100 text-gray-800 border-gray-200'
    }
    
    const selectedColor = selected ? 'ring-4 ring-blue-500 ring-opacity-50 border-blue-500' : ''
    return `${baseColors[status] || baseColors.maintenance} ${selectedColor}`
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'available': return 'Disponibilă'
      case 'occupied': return 'Ocupată'
      case 'reserved': return 'Rezervată'
      case 'maintenance': return 'În mentenanță'
      default: return 'Necunoscut'
    }
  }

  return (
    <div className="flex h-full">
      {/* Restaurant Layout */}
      <div className="flex-1 bg-card rounded-lg border border-border p-6 mr-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-foreground">Harta Restaurantului</h3>
          {selectedTable && (
            <button 
              onClick={clearSelection}
              className="flex items-center gap-2 px-3 py-1 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 transition-colors text-sm"
            >
              <X className="h-4 w-4" />
              Anulează selecția (Masa {selectedTable})
            </button>
          )}
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-3">
          {tables.map((table) => (
            <div
              key={table.id}
              onClick={() => selectTable(table.id)}
              className={`aspect-square min-w-[120px] min-h-[120px] p-3 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md ${getStatusColor(table.status, table.selected)}`}
            >
              <div className="h-full flex flex-col justify-center items-center text-center">
                <div className="font-bold text-lg mb-1">{table.id}</div>
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Users className="h-3 w-3" />
                  <span className="text-xs">{table.capacity}</span>
                </div>
                <div className="text-xs mb-1">
                  {getStatusText(table.status)}
                </div>
                {table.reservation && (
                  <div className="text-xs">
                    <div className="font-medium truncate text-center">{table.reservation}</div>
                    <div className="flex items-center justify-center gap-1">
                      <Clock className="h-2 w-2" />
                      <span>{table.time}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Operations Menu */}
      <div className="w-80 bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <CreditCard className="h-5 w-5 text-primary" />
          Operațiuni
        </h3>
        
        <div className="space-y-4">
          {/* Always Available Options */}
          <div className="space-y-2">
            <h4 className="font-medium text-foreground text-sm">Opțiuni generale</h4>
            <button 
              onClick={handleNewBill}
              className="w-full flex items-center gap-3 p-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Notă nouă</span>
            </button>
  
          </div>

          {/* Table-specific Options */}
          {selectedTable ? (
            <div className="space-y-2">
              <h4 className="font-medium text-foreground text-sm">Masa {selectedTable}</h4>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="text-sm text-blue-700">
                  {tables.find(t => t.id === selectedTable)?.reservation ? (
                    <>
                      <div className="font-medium">{tables.find(t => t.id === selectedTable).reservation}</div>
                      <div className="text-xs opacity-75">{tables.find(t => t.id === selectedTable).time}</div>
                    </>
                  ) : (
                    <div className="font-medium">Fără rezervare</div>
                  )}
                </div>
              </div>
              
              <div className="space-y-2">
                <button 
                  onClick={handlePayment}
                  className="w-full flex items-center gap-3 p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>Plătește nota</span>
                </button>
                
                <button className="w-full flex items-center gap-3 p-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm">
                  <Users className="h-4 w-4" />
                  <span>Eliberează masa</span>
                </button>
                
                <button 
                  onClick={handleViewBill}
                  className="w-full text-left p-2 text-sm bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                >
                  Afișează nota curentă
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center text-muted-foreground py-4">
              <Users className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Selectează o masă pentru opțiuni specifice</p>
            </div>
          )}

          {/* Quick Stats */}
          <div className="border-t pt-4">
            <h4 className="font-medium text-foreground mb-3 text-sm">Status rapid</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex justify-between">
                <span className="text-green-600">Disponibile:</span>
                <span className="font-medium">{tables.filter(t => t.status === 'available').length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-600">Ocupate:</span>
                <span className="font-medium">{tables.filter(t => t.status === 'occupied').length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-yellow-600">Rezervate:</span>
                <span className="font-medium">{tables.filter(t => t.status === 'reserved').length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Mentenanță:</span>
                <span className="font-medium">{tables.filter(t => t.status === 'maintenance').length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <PaymentModal 
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        tableId={selectedTable}
        tableData={getSelectedTableData()}
      />

      <ViewBillModal 
        isOpen={showViewBillModal}
        onClose={() => setShowViewBillModal(false)}
        tableId={selectedTable}
        tableData={getSelectedTableData()}
      />

      <AddProductsModal 
        isOpen={showAddProductsModal}
        onClose={() => setShowAddProductsModal(false)}
        tableId={selectedTable}
      />
    </div>
  )
}

export default Tables

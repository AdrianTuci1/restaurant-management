import { X, Receipt, Printer, Download, Edit } from 'lucide-react'

const ViewBillModal = ({ isOpen, onClose, tableId, tableData }) => {
  // Simulare date notă
  const billData = {
    billNumber: 'B-2024-001',
    tableId: tableId,
    clientName: tableData?.reservation || 'Fără rezervare',
    date: new Date().toLocaleString('ro-RO'),
    items: [
      { id: 1, name: 'Pizza Margherita', quantity: 2, price: 45.00, total: 90.00 },
      { id: 2, name: 'Coca Cola 0.5L', quantity: 2, price: 8.50, total: 17.00 },
      { id: 3, name: 'Tiramisu', quantity: 1, price: 25.00, total: 25.00 },
      { id: 4, name: 'Cafea', quantity: 2, price: 12.00, total: 24.00 }
    ],
    subtotal: 156.00,
    tax: 29.64,
    tip: 20.00,
    total: 205.64,
    status: 'pending', // pending, paid, cancelled
    waiter: 'Maria Popescu'
  }

  const handlePrint = () => {
    // Logica pentru printare
    console.log('Printing bill...')
  }

  const handleDownload = () => {
    // Logica pentru descărcare PDF
    console.log('Downloading bill...')
  }

  const handleEdit = () => {
    // Logica pentru editare notă
    console.log('Editing bill...')
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'paid': return 'bg-green-100 text-green-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'În așteptare'
      case 'paid': return 'Plătită'
      case 'cancelled': return 'Anulată'
      default: return 'Necunoscut'
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Nota de plată - Masa {tableId}
            </h2>
            <p className="text-sm text-gray-600">Număr: {billData.billNumber}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Bill Info */}
        <div className="p-6 border-b bg-gray-50">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Client:</span>
              <p className="text-gray-900">{billData.clientName}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Chelner:</span>
              <p className="text-gray-900">{billData.waiter}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Data:</span>
              <p className="text-gray-900">{billData.date}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Status:</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(billData.status)}`}>
                {getStatusText(billData.status)}
              </span>
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="p-6">
          <h3 className="font-medium text-gray-900 mb-4">Produse comandate</h3>
          <div className="space-y-3">
            {billData.items.map(item => (
              <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-100">
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{item.name}</div>
                  <div className="text-sm text-gray-600">
                    {item.quantity} x {item.price.toFixed(2)} RON
                  </div>
                </div>
                <div className="font-medium text-gray-900">
                  {item.total.toFixed(2)} RON
                </div>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="mt-6 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal:</span>
              <span className="text-gray-900">{billData.subtotal.toFixed(2)} RON</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">TVA (19%):</span>
              <span className="text-gray-900">{billData.tax.toFixed(2)} RON</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Bacșiș:</span>
              <span className="text-gray-900">{billData.tip.toFixed(2)} RON</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t pt-2">
              <span className="text-gray-900">Total:</span>
              <span className="text-gray-900">{billData.total.toFixed(2)} RON</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 border-t bg-gray-50">
          <div className="flex gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              <Printer className="h-4 w-4" />
              Printează
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              <Download className="h-4 w-4" />
              Descarcă PDF
            </button>
            <button
              onClick={handleEdit}
              className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
            >
              <Edit className="h-4 w-4" />
              Editează
            </button>
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              Închide
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewBillModal

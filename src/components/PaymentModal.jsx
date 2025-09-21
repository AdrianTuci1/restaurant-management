import { X, CreditCard, Banknote, Smartphone, Receipt } from 'lucide-react'
import { useState } from 'react'

const PaymentModal = ({ isOpen, onClose, tableId, tableData }) => {
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [amount, setAmount] = useState('')
  const [tip, setTip] = useState('')
  const [showReceipt, setShowReceipt] = useState(false)

  // Simulare date notă
  const billData = {
    tableId: tableId,
    items: [
      { id: 1, name: 'Pizza Margherita', quantity: 2, price: 45.00, total: 90.00 },
      { id: 2, name: 'Coca Cola 0.5L', quantity: 2, price: 8.50, total: 17.00 },
      { id: 3, name: 'Tiramisu', quantity: 1, price: 25.00, total: 25.00 }
    ],
    subtotal: 132.00,
    tax: 24.96,
    tip: parseFloat(tip) || 0,
    total: 156.96 + (parseFloat(tip) || 0)
  }

  const paymentMethods = [
    { id: 'cash', name: 'Numerar', icon: Banknote, color: 'bg-green-600' },
    { id: 'card', name: 'Card', icon: CreditCard, color: 'bg-blue-600' },
    { id: 'mobile', name: 'Mobile Pay', icon: Smartphone, color: 'bg-purple-600' }
  ]

  const handlePayment = () => {
    // Aici ar fi logica de procesare a plății
    setShowReceipt(true)
  }

  const handleClose = () => {
    setShowReceipt(false)
    setAmount('')
    setTip('')
    setPaymentMethod('cash')
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            Plata Notă - Masa {tableId}
          </h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {!showReceipt ? (
          <>
            {/* Bill Summary */}
            <div className="p-6 border-b bg-gray-50">
              <h3 className="font-medium text-gray-900 mb-3">Detalii notă</h3>
              <div className="space-y-2 text-sm">
                {billData.items.map(item => (
                  <div key={item.id} className="flex justify-between">
                    <span>{item.quantity}x {item.name}</span>
                    <span className="font-medium">{item.total.toFixed(2)} RON</span>
                  </div>
                ))}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>{billData.subtotal.toFixed(2)} RON</span>
                  </div>
                  <div className="flex justify-between">
                    <span>TVA:</span>
                    <span>{billData.tax.toFixed(2)} RON</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span>{billData.total.toFixed(2)} RON</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tip Section */}
            <div className="p-6 border-b">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bacșiș (opțional)
              </label>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {[10, 15, 20].map(percentage => (
                  <button
                    key={percentage}
                    onClick={() => setTip((billData.subtotal * percentage / 100).toFixed(2))}
                    className="p-2 text-sm bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                  >
                    {percentage}%
                  </button>
                ))}
              </div>
              <input
                type="number"
                value={tip}
                onChange={(e) => setTip(e.target.value)}
                placeholder="Suma bacșiș"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Payment Method */}
            <div className="p-6 border-b">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Metoda de plată
              </label>
              <div className="space-y-2">
                {paymentMethods.map(method => {
                  const Icon = method.icon
                  return (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-colors ${
                        paymentMethod === method.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className={`p-2 rounded-lg ${method.color}`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <span className="font-medium">{method.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Amount Input for Cash */}
            {paymentMethod === 'cash' && (
              <div className="p-6 border-b">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Suma primită
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Introduceți suma primită"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {amount && parseFloat(amount) > 0 && (
                  <div className="mt-2 text-sm">
                    <div className="flex justify-between">
                      <span>Rest de plată:</span>
                      <span className="font-medium text-green-600">
                        {(parseFloat(amount) - billData.total).toFixed(2)} RON
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Actions */}
            <div className="p-6 flex gap-3">
              <button
                onClick={handleClose}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
              >
                Anulează
              </button>
              <button
                onClick={handlePayment}
                disabled={paymentMethod === 'cash' && (!amount || parseFloat(amount) < billData.total)}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Confirmă Plata
              </button>
            </div>
          </>
        ) : (
          /* Receipt */
          <div className="p-6">
            <div className="text-center mb-6">
              <Receipt className="h-12 w-12 text-green-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900">Plata confirmată!</h3>
              <p className="text-gray-600">Nota a fost plătită cu succes</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">
                  {billData.total.toFixed(2)} RON
                </div>
                <div className="text-sm text-gray-600">
                  Metodă: {paymentMethods.find(m => m.id === paymentMethod)?.name}
                </div>
                {tip && (
                  <div className="text-sm text-gray-600 mt-1">
                    Bacșiș: {tip} RON
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowReceipt(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
              >
                Nouă Plată
              </button>
              <button
                onClick={handleClose}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Închide
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PaymentModal

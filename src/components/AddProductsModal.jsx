import { X, Plus, Minus, Search, ShoppingCart, Check } from 'lucide-react'
import { useState } from 'react'

const AddProductsModal = ({ isOpen, onClose, tableId }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [cart, setCart] = useState([])

  // Simulare produse din meniu
  const menuProducts = [
    // Pizza
    { id: 1, name: 'Pizza Margherita', category: 'pizza', price: 45.00, description: 'Sos roșii, mozzarella, busuioc' },
    { id: 2, name: 'Pizza Quattro Stagioni', category: 'pizza', price: 52.00, description: 'Sos roșii, mozzarella, șuncă, ciuperci, măsline' },
    { id: 3, name: 'Pizza Prosciutto', category: 'pizza', price: 48.00, description: 'Sos roșii, mozzarella, prosciutto' },
    { id: 4, name: 'Pizza Vegetariana', category: 'pizza', price: 46.00, description: 'Sos roșii, mozzarella, legume' },
    
    // Băuturi
    { id: 5, name: 'Coca Cola 0.5L', category: 'bauturi', price: 8.50, description: 'Băutură răcoritoare' },
    { id: 6, name: 'Fanta 0.5L', category: 'bauturi', price: 8.50, description: 'Băutură răcoritoare' },
    { id: 7, name: 'Apă minerală 0.5L', category: 'bauturi', price: 6.00, description: 'Apă minerală naturală' },
    { id: 8, name: 'Cafea', category: 'bauturi', price: 12.00, description: 'Cafea espresso' },
    { id: 9, name: 'Ceai', category: 'bauturi', price: 10.00, description: 'Ceai de plante' },
    
    // Deserturi
    { id: 10, name: 'Tiramisu', category: 'deserturi', price: 25.00, description: 'Desert clasic italian' },
    { id: 11, name: 'Panna Cotta', category: 'deserturi', price: 22.00, description: 'Desert cu vanilie și fructe' },
    { id: 12, name: 'Gelato', category: 'deserturi', price: 18.00, description: 'Înghețată artizanală' },
    
    // Pasta
    { id: 13, name: 'Spaghetti Carbonara', category: 'pasta', price: 38.00, description: 'Paste cu sos carbonara' },
    { id: 14, name: 'Penne Arrabbiata', category: 'pasta', price: 35.00, description: 'Paste cu sos picant' },
    { id: 15, name: 'Lasagna', category: 'pasta', price: 42.00, description: 'Lasagna cu carne și sos bechamel' }
  ]

  const categories = [
    { id: 'all', name: 'Toate' },
    { id: 'pizza', name: 'Pizza' },
    { id: 'pasta', name: 'Paste' },
    { id: 'bauturi', name: 'Băuturi' },
    { id: 'deserturi', name: 'Deserturi' }
  ]

  const filteredProducts = menuProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId))
  }

  const toggleProductInCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      removeFromCart(product.id)
    } else {
      addToCart(product)
    }
  }

  const getProductQuantity = (productId) => {
    const item = cart.find(item => item.id === productId)
    return item ? item.quantity : 0
  }

  const isProductInCart = (productId) => {
    return cart.some(item => item.id === productId)
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, quantity }
          : item
      ))
    }
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const handleSubmitOrder = () => {
    // Aici ar fi logica pentru trimiterea comenzii
    console.log('Order submitted:', { tableId, items: cart, total: getCartTotal() })
    setCart([])
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {tableId ? `Adaugă produse - Masa ${tableId}` : 'Adaugă produse - Notă nouă'}
            </h2>
            <p className="text-sm text-gray-600">Selectează produse din meniu</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Left Panel - Menu */}
          <div className="flex-1 p-6 overflow-y-auto">
            {/* Search and Filters */}
            <div className="mb-6">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Caută produse..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div className="flex gap-2 flex-wrap">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProducts.map(product => {
                const quantity = getProductQuantity(product.id)
                const inCart = isProductInCart(product.id)
                
                return (
                  <div 
                    key={product.id} 
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 hover:shadow-lg ${
                      inCart 
                        ? 'border-blue-500 bg-blue-50 shadow-md' 
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                    onClick={() => toggleProductInCart(product)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className={`font-medium ${inCart ? 'text-blue-900' : 'text-gray-900'}`}>
                        {product.name}
                      </h3>
                      <span className={`text-lg font-bold ${inCart ? 'text-blue-600' : 'text-gray-600'}`}>
                        {product.price.toFixed(2)} RON
                      </span>
                    </div>
                    
                    <p className={`text-sm mb-3 ${inCart ? 'text-blue-700' : 'text-gray-600'}`}>
                      {product.description}
                    </p>
                    

                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Panel - Cart */}
          <div className="w-80 border-l border-gray-200 p-6 flex flex-col">
            <h3 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Coș ({cart.length})
            </h3>

            {cart.length === 0 ? (
              <div className="flex-1 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <ShoppingCart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Coșul este gol</p>
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto space-y-3">
                  {cart.map(item => (
                    <div key={item.id} className="border border-gray-200 rounded-lg p-3">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium text-gray-900 text-sm">{item.name}</h4>
                        <span className="font-bold text-blue-600">{item.price.toFixed(2)} RON</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 transition-colors"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 transition-colors"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        
                        <div className="text-right">
                          <div className="font-medium text-gray-900">
                            {(item.price * item.quantity).toFixed(2)} RON
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-xs text-red-600 hover:text-red-700"
                          >
                            Șterge
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total and Submit */}
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-bold text-gray-900">Total:</span>
                    <span className="text-xl font-bold text-blue-600">{getCartTotal().toFixed(2)} RON</span>
                  </div>
                  
                  <button
                    onClick={handleSubmitOrder}
                    className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                  >
                    Trimite Comanda
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddProductsModal

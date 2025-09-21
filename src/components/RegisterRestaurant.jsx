import { useState } from 'react'

function RegisterRestaurant({ onRegister, onBackToSignIn }) {
  const [formData, setFormData] = useState({
    nume: '',
    alias: '',
    secret: '',
    numeUtilizator: '',
    parola: '',
    confirmaParola: ''
  })

  const [errors, setErrors] = useState({})

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.nume.trim()) {
      newErrors.nume = 'Numele restaurantului este obligatoriu'
    }

    if (!formData.alias.trim()) {
      newErrors.alias = 'Alias-ul restaurantului este obligatoriu'
    }

    if (!formData.secret.trim()) {
      newErrors.secret = 'Secretul este obligatoriu'
    }

    if (!formData.numeUtilizator.trim()) {
      newErrors.numeUtilizator = 'Numele utilizatorului administrator este obligatoriu'
    }

    if (!formData.parola) {
      newErrors.parola = 'Parola este obligatorie'
    } else if (formData.parola.length < 6) {
      newErrors.parola = 'Parola trebuie să aibă cel puțin 6 caractere'
    }

    if (!formData.confirmaParola) {
      newErrors.confirmaParola = 'Confirmarea parolei este obligatorie'
    } else if (formData.parola !== formData.confirmaParola) {
      newErrors.confirmaParola = 'Parolele nu se potrivesc'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      onRegister(formData)
    }
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="bg-white p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Înregistrare Restaurant</h1>
          <p className="text-gray-600">Obtineti acces la sistemul de management.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="nume" className="block text-sm font-medium text-gray-700 mb-2">
              Nume Restaurant
            </label>
            <input
              type="text"
              id="nume"
              name="nume"
              value={formData.nume}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                errors.nume ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Introduceți numele restaurantului"
            />
            {errors.nume && <p className="text-red-500 text-sm mt-1">{errors.nume}</p>}
          </div>

          <div>
            <label htmlFor="alias" className="block text-sm font-medium text-gray-700 mb-2">
              Alias Restaurant
            </label>
            <input
              type="text"
              id="alias"
              name="alias"
              value={formData.alias}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                errors.alias ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Introduceți alias-ul restaurantului"
            />
            {errors.alias && <p className="text-red-500 text-sm mt-1">{errors.alias}</p>}
          </div>

          <div>
            <label htmlFor="secret" className="block text-sm font-medium text-gray-700 mb-2">
              Secret
            </label>
            <input
              type="text"
              id="secret"
              name="secret"
              value={formData.secret}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                errors.secret ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Secret pentru crearea resauranului"
            />
            {errors.secret && <p className="text-red-500 text-sm mt-1">{errors.secret}</p>}
          </div>

          <div>
            <label htmlFor="numeUtilizator" className="block text-sm font-medium text-gray-700 mb-2">
              Nume Utilizator Administrator
            </label>
            <input
              type="text"
              id="numeUtilizator"
              name="numeUtilizator"
              value={formData.numeUtilizator}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                errors.numeUtilizator ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Introduceți numele utilizatorului administrator"
            />
            {errors.numeUtilizator && <p className="text-red-500 text-sm mt-1">{errors.numeUtilizator}</p>}
          </div>

          <div>
            <label htmlFor="parola" className="block text-sm font-medium text-gray-700 mb-2">
              Parolă
            </label>
            <input
              type="password"
              id="parola"
              name="parola"
              value={formData.parola}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                errors.parola ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Introduceți parola"
            />
            {errors.parola && <p className="text-red-500 text-sm mt-1">{errors.parola}</p>}
          </div>

          <div>
            <label htmlFor="confirmaParola" className="block text-sm font-medium text-gray-700 mb-2">
              Confirmă Parola
            </label>
            <input
              type="password"
              id="confirmaParola"
              name="confirmaParola"
              value={formData.confirmaParola}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                errors.confirmaParola ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Confirmați parola"
            />
            {errors.confirmaParola && <p className="text-red-500 text-sm mt-1">{errors.confirmaParola}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            Înregistrare Restaurant
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={onBackToSignIn}
            className="text-blue-600 hover:text-blue-800 font-medium underline cursor-pointer transition-colors duration-200"
          >
            ← Înapoi la Autentificare
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Prin înregistrare, sunteți de acord cu termenii și condițiile aplicației.
          </p>
        </div>
      </div>
    </div>
  )
}

export default RegisterRestaurant

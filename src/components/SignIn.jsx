import { useState } from 'react'

function SignIn({ onSignIn, onDemo, onRegister }) {
  const [formData, setFormData] = useState({
    alias: '',
    nume: '',
    parola: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.alias && formData.nume && formData.parola) {
      onSignIn(formData)
    }
  }

  const handleDemo = () => {
    onDemo()
  }

  const handleRegisterClick = () => {
    onRegister()
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="bg-white p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Simplu Restaurant</h1>
          <p className="text-gray-600">Sistem de management pentru restaurant</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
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
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Introduceți alias-ul restaurantului"
              required
            />
          </div>

          <div>
            <label htmlFor="nume" className="block text-sm font-medium text-gray-700 mb-2">
              Nume utilizator
            </label>
            <input
              type="text"
              id="nume"
              name="nume"
              value={formData.nume}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Introduceți numele de utilizator"
              required
            />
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
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Introduceți parola"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Conectare
          </button>
        </form>

        <div className="mt-6 space-y-3">
          <button
            onClick={handleDemo}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Demo
          </button>

          <div className="text-center">
            <button
              onClick={handleRegisterClick}
              className="text-blue-600 hover:text-blue-800 font-medium underline cursor-pointer transition-colors duration-200"
            >
              Înregistrare Restaurant
            </button>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Versiunea demo nu necesită autentificare și vă permite să explorați funcționalitățile aplicației.
          </p>
        </div>
      </div>
    </div>
  )
}

export default SignIn

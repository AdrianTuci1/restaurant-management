import { useState, useEffect } from 'react'
import Layout from './components/Layout'
import SignIn from './components/SignIn'
import RegisterRestaurant from './components/RegisterRestaurant'
import Dashboard from './components/Dashboard'
import Reservations from './components/Reservations'
import Tables from './components/Tables'
import AICalls from './components/AICalls'
import Clients from './components/Clients'
import Reports from './components/Reports'
import Settings from './components/Settings'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isDemoMode, setIsDemoMode] = useState(false)
  const [showRegistration, setShowRegistration] = useState(false)
  const [userInfo, setUserInfo] = useState(null)
  const [activeSection, setActiveSection] = useState('dashboard')
  const [isInitialized, setIsInitialized] = useState(false)

  // Load authentication state from localStorage on component mount
  useEffect(() => {
    const savedAuthState = localStorage.getItem('restaurantAuth')
    if (savedAuthState) {
      try {
        const authData = JSON.parse(savedAuthState)
        if (authData.isAuthenticated && authData.userInfo) {
          setIsAuthenticated(true)
          setIsDemoMode(authData.isDemoMode || false)
          setUserInfo(authData.userInfo)
          setActiveSection(authData.activeSection || 'dashboard')
        }
      } catch (error) {
        console.error('Error loading authentication state:', error)
        localStorage.removeItem('restaurantAuth')
      }
    }
    setIsInitialized(true)
  }, [])

  // Save authentication state to localStorage whenever it changes
  useEffect(() => {
    if (isInitialized) {
      const authState = {
        isAuthenticated,
        isDemoMode,
        userInfo,
        activeSection,
        timestamp: new Date().toISOString()
      }
      
      if (isAuthenticated) {
        localStorage.setItem('restaurantAuth', JSON.stringify(authState))
      } else {
        localStorage.removeItem('restaurantAuth')
      }
    }
  }, [isAuthenticated, isDemoMode, userInfo, activeSection, isInitialized])

  const handleSignIn = (credentials) => {
    // Simulate authentication - in a real app, this would make an API call
    console.log('Sign in attempt:', credentials)
    setUserInfo({
      alias: credentials.alias,
      nume: credentials.nume,
      isDemo: false
    })
    setIsAuthenticated(true)
    setIsDemoMode(false)
  }

  const handleDemo = () => {
    console.log('Demo mode activated')
    setUserInfo({
      alias: 'Demo Restaurant',
      nume: 'Utilizator Demo',
      isDemo: true
    })
    setIsAuthenticated(true)
    setIsDemoMode(true)
  }

  const handleShowRegistration = () => {
    setShowRegistration(true)
  }

  const handleBackToSignIn = () => {
    setShowRegistration(false)
  }

  const handleRegister = (registrationData) => {
    // Simulate registration - in a real app, this would make an API call
    console.log('Registration attempt:', registrationData)
    
    // Simulate successful registration and automatic sign-in
    setUserInfo({
      alias: registrationData.alias,
      nume: registrationData.numeUtilizator,
      isDemo: false
    })
    setIsAuthenticated(true)
    setIsDemoMode(false)
    setShowRegistration(false)
    
    // In a real app, you might want to show a success message
    alert('Restaurantul a fost înregistrat cu succes!')
  }

  const handleSignOut = () => {
    setIsAuthenticated(false)
    setIsDemoMode(false)
    setShowRegistration(false)
    setUserInfo(null)
    setActiveSection('dashboard')
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />
      case 'reservations':
        return <Reservations />
      case 'tables':
        return <Tables />
      case 'ai-calls':
        return <AICalls />
      case 'clients':
        return <Clients />
      case 'reports':
        return <Reports />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  // Show loading state while initializing
  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Se încarcă...</p>
        </div>
      </div>
    )
  }

  // Show registration page if requested
  if (showRegistration) {
    return (
      <RegisterRestaurant 
        onRegister={handleRegister}
        onBackToSignIn={handleBackToSignIn}
      />
    )
  }

  // Show sign-in page if not authenticated
  if (!isAuthenticated) {
    return (
      <SignIn 
        onSignIn={handleSignIn}
        onDemo={handleDemo}
        onRegister={handleShowRegistration}
      />
    )
  }

  // Show main app if authenticated
  return (
    <Layout 
      activeSection={activeSection} 
      setActiveSection={setActiveSection}
      userInfo={userInfo}
      onSignOut={handleSignOut}
      isDemoMode={isDemoMode}
    >
      {renderContent()}
    </Layout>
  )
}

export default App

import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Admin from './Pages/Admin/Admin'
import { PortfolioProvider } from './context/PortfolioContext'

const App = () => {
  return (
    <PortfolioProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </PortfolioProvider>
  )
}

export default App
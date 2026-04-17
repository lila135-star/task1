import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import LatestCollections from './components/LatestCollections'
import './App.css'

function App() {
  return (
    <div className="container">
      <Navbar />
      <Hero />
      <LatestCollections />
    </div>
  )
}

export default App
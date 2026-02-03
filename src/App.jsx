import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from './modules/NavBar'
import Footer from './modules/Footer'
import Header from './modules/Header'

export default function App() {
  return (
    <div>
      <NavBar />
      <Outlet />
      <Footer />
      
      
    </div>
  )
}

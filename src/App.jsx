import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import ScrollToTop from './components/ScrollToTop' // Add this import
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import Updates from './pages/Updates'
import Complaints from './pages/Complaints'
import Contact from './pages/Contact'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <ScrollToTop /> {/* Add this line */}
      <Navbar />
      <main className="flex-1 w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

function NotFound() {
  return (
    <div className="container text-center py-20">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">404 - Page Not Found</h1>
      <p className="text-gray-600 mb-8">The page you're looking for doesn't exist.</p>
      <a href="/" className="btn-primary">Go Back Home</a>
    </div>
  )
}
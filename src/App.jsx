import { useState } from 'react'
import './App.css'
import Header from './companents/Header'
import Openpage from './companents/Openpage'
import Footer from './companents/Footer'

function App() {

  return (
    <>
      <Header />
      <main>
        <Openpage />
        <Footer />
      </main>
    </>
  )
}

export default App

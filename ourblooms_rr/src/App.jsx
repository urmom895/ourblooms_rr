
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './components/Home/Home'
import About from './components/About/About'
import Gallery from './components/Gallery/Gallery'

import SignUp from './components/Page/SignUp'
import LogIn from './components/Page/LogIn'
import Forgot from './components/Page/Forgot'

import './App.css'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<><Home /><Footer /></>} />
        <Route path="/about" element={<><About /><Footer /></>} />
        <Route path="/gallery" element={<><Gallery /><Footer /></>} />

        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<LogIn />} />
        <Route path="/forgot-password" element={<Forgot />} />
      </Routes>
    </>
  )
}

export default App

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import InterviewPage from './pages/InterviewPage'
import Dashboard from './pages/Dashboard.jsx'
import ProtectedRoute from "./components/ProtectedRoute";

 

function App() {


  return (
   <Routes>
     <Route path="/" element={<LandingPage/>} />
     <Route path="/login" element={<Login />} />
     <Route path="/signup" element={<Signup />} />
     
     <Route path="/dashboard" element={<ProtectedRoute> <Dashboard /> </ProtectedRoute>} />
     <Route path="/interview" element={<InterviewPage />} />
   </Routes>
  )
}

export default App

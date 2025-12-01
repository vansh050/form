import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import Signup from './Signup'
import Login from './Login'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import Hello from './Hello'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Signup />} />
        <Route path='/register' element={<Signup />} />
        <Route path='/login' element={<Login />} />
        <Route path='/Hello' element={<Hello/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App

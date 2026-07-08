import React from 'react'
import Login from './Login'
import Signup from './Signin'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ForgotPassword from './ForgotPassword'

function Forms() {
  return (
    <div>

        <BrowserRouter>
        <Routes>
            <Route path='/' element={<Login/>}> </Route> 
            <Route path='/signup' element={<Signup/>}> </Route>
            <Route path='/forgot' element={<ForgotPassword/>}> </Route>
        </Routes>
        </BrowserRouter>


   
    </div>
  )
}

export default Forms

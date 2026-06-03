import React from 'react'
import Header from './Module3/components/Header'
import Nav from './Module3/components/Nav'
import Footer from './Module3/components/Footer'
import Aside from './Module3/components/Aside'
import Main from './Module3/components/Main'
const App = () => {
  return (
    <div>
      <Header/>
      <Nav/>
      <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
        <Aside/>
        <Main/>
      </div>
      <Footer/>
    </div>
  )
}

export default App

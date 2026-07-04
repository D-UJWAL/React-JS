import React from 'react'

const withAuth = (Wrapped) => {
return()=>{
  return (
    <div>
      <h1>Hoc Example</h1>
      <Wrapped/>
    </div>
  )
}}
function login(){
    return(
        <>
        <h3>User is logged in</h3>
        </>)}
let Auth=withAuth(login)
export default Auth

import React from 'react'
import Profile from './Profile'
import Home from './Home'
function Conditional({con}) {
    const login=<h3>You have Been logged successfully</h3>
    const logout=<h3>You Logged out</h3>
  return (
    <div>
      {con?login:logout}
      {con?<Profile/>:<Home/>}
    </div>
  )
}

export default Conditional
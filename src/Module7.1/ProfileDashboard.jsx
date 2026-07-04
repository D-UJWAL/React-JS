import React from 'react'

function WithUser(WrapUser) {
return(props)=>{
  return (
    <div>
      <h1>With user</h1>
      <Wrapper {...props}name="virat" city="Delhi"></Wrapper>
    </div>
  )
}}
function Profile({name,city}){
    return(
        <>
        <h4>My name is {name}</h4>
        <p>I am from {city}</p>
        </>
    )
}
let ProfileDashboard=WithUser(Profile)
export default ProfileDashboard

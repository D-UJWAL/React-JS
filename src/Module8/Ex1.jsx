import React, { useState } from 'react'

function Ex1() {
    const[state,setState]=useState(100)
    const[name,setName]=useState("Raj")
    const[isplaced,setIsplaced]=useState(true)
    const[data,setData]=useState({name:"ujwal",age:22})
    const[arr,setArr]=useState([500,600,700])
    const[imageurl,setImageUrl]=useState("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh77nvxLE1SoE0Oa79Ko0RkuUcegtilgKvGA&s")
  return (
    <div>
      <h1>{state}</h1>
      <h3>My name is {name}</h3>
      {isplaced?<p>yes</p>:<p>no</p>}
      <h4>My name is {data.name} i am {data.age} years old</h4>
      <p>{arr[1]}</p>
      <img src={imageurl} alt="noimage"/>
    </div>
  )
}

export default Ex1

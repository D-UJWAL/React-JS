import React,{useState} from 'react'

function Ex1(){
    const[state,setState]=useState({name:"Dhoni"})
    const handleChange=()=>{
        setState({name:"Rohit",city:"Banglore",age:30})
    let handleChange=()=>{
        setState({...state,name:"Rohit"})
    }
    }
  return (
    <div>
      <h1>My name is {state.name}</h1>
      <h2>I am from Mumbai</h2>
      <p>I am {state.age} years old</p>
      <button onClick={handleChange}>Change Name</button>
    </div>
  )
}

export default Ex1

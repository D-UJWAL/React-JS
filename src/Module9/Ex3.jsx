import React, { useEffect,useRef,useState } from 'react'

function Ex3() {
    const[count,setCount]=useState(0)
    let previousValue=useRef()
    useEffect(()=>{
        previousValue.current=count
    }),[count]
  return (
    <div>
      <h1>Previous value storage</h1>
      <h5>Curret value storage:{count}</h5>
      <h5>Previous value: {previousValue.current}</h5>
      <button onClick={()=>setCount(count+1)}>Increment</button>
    </div>
  )
}

export default Ex3

import React, { useRef,useEffect } from 'react'

function Ex2() {
    let inputRef=useRef()
    let inputRef1=useRef()
    useEffect(()=>{
        inputRef.current.focus()
    },[])
    let handleChange=()=>{
        inputRef1.current.focus()
    }
  return (
    <div>
      <h1>Focus input automatically</h1>
      <input type='text' ref={inputRef}/>
      <br></br>
      <br></br>
    <input type="text" ref={inputRef1} />
      <button onClick={handleChange}>Click</button>
    </div>
  )
}

export default Ex2

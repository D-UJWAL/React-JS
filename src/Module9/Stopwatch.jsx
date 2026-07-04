import React, { useRef ,useState} from 'react'

function Stopwatch() {
    const[time,setTime]=useState(0)
    const intervalRef=useRef()
    const StartTimer=()=>{
    intervalRef.current=setInterval(()=>{
        setTime((prev)=>prev+1)
    },1000)
}
const stopTimer=()=>{
    clearInterval(intervalRef.current)
}
  return (
    <div>
      <h1>Stopwatch using useRef hook</h1>
      <h5>Time:{time}</h5>
      <button onClick={StartTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </div>
  )
}

export default Stopwatch

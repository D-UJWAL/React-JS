import React, { useContext } from 'react'
import Component3 from './Component3'
import { contextData } from './Component1'
function Component2() {
  let data=useContext(contextData)
  return (
    <div style={{height:"400px",width:"500px",
        boxShadow:"0px 0px 10px black"
    }}>
      <h1>Component2</h1>
       <img src={data[1]} style={{width:"200px",height:"200px"}} alt=""></img>
      <Component3 />
    </div>
  )
}

export default Component2
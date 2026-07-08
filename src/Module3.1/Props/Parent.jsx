import React from 'react'
import Child from './Child'
function Parent() {
    let name="Ujwal D"
      const age=22
      let condition=true
  return (
      
    <div>
    <h1>Parent Component</h1>
    <Child name={name} age={age} condition={condition} />
    <Child name={name} age={age} condition={condition} />
    <Child name={name} age={age} condition={condition} />
    </div>
  )
}

export default Parent

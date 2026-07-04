import React from 'react'

function Child(props) {
  return (
    <div>
      <h1>Child Component</h1>
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
      <p>Condition: {props.condition ? 'True' : 'False'}</p>
    </div>
  )
}

export default Child

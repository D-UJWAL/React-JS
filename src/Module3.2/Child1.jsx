import React from 'react'
function Child1(props) {
  return (
    <div>
      <h1>Name:{props.name}</h1>
      <h1>Age:{props.age}</h1>
      <h1>City:{props.city}</h1>
      <h1>Company:{props.company}</h1>
      <h1>Experience:{props.expyears}</h1>
    </div>
  )
}

export default Child1
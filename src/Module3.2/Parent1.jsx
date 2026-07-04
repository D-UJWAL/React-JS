import React from 'react'
import Child1 from './Child1'
function Parent1() {
    let company="wipro"
    let expyears="3 years"
  return (
    <>
     <Child1 name ="Ujwal" age="22"
     city="Pune" company={company} expyears={expyears}/>
    </>
  )
}

export default Parent1

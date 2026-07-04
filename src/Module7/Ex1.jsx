// import React from 'react'

// function Ex1() {
//   return (
//     <div>
//         <div>
//             <h1>Ordered list</h1>
//             <ol>
//                 <li> benz</li>
//                 <li> BMW</li>
//                 <li> Audi</li>
//                 <li> Range Rover</li>

//             </ol>
//         </div>

//         <div>
//             <h1>Unordered list</h1>
//             <ul>
//                 <li> Raj</li>
//                 <li> Riya</li>
//                 <li> Virat</li>
//                 <li> Sachin </li>
//             </ul>
//         </div>

//         <div>
//             <h1>Nested list</h1>
//            <ol>
//             <li> Python full stack</li>
//                 <ul >
//                     <li> Core Python</li>
//                     <li> Webtechnology</li>
//                     <li> My sql</li>
//                     <li> Django and restapi </li>
//                 </ul>
//             <li> java full stack</li>
//                 <ul>
//                     <li> Core java</li>
//                     <li> Webtechnology</li>
//                     <li> My sql</li>
//                     <li> J2EE and JDBS </li>
//                 </ul>
//             <li> MERN  stack</li>
//                 <ul>
//                     <li> React</li>
//                     <li> node</li>
//                     <li> Express</li>
//                     <li> MongoDB   </li>
//                 </ul>   

//            </ol>
//         </div>
      
//     </div>
//   )
// }

// export default Ex1


//import React from 'react'

// function Ex1() {
//    let cars=['Benz','BMW','Audi','RangeRover']
//   return (
//     <div>
//       <h1>Ordered List</h1>
//       <ol>
//         {cars.map((Element,index)=>{
//             return <><li>{Element}</li></>
//         })
//     }
//     </ol>
//   </div>
//  )
//}

//export default Ex1


import React from 'react'

function Example2() {
   const bikes = [
  "https://images.unsplash.com/photo-1558981806-ec527fa84c39",
  "https://images.unsplash.com/photo-1529429617124-aee711a5ac1c",
  "https://images.unsplash.com/photo-1517846693594-1567da72af75",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
  "https://images.unsplash.com/photo-1558981403-c5f9891cdbc5",
  "https://images.unsplash.com/photo-1609630875171-b1321377ee65",
  "https://images.unsplash.com/photo-1580310614729-ccd69652491d",
  "https://images.unsplash.com/photo-1622185135505-2d7950039948",
  "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87",
  "https://images.unsplash.com/photo-1611242320536-f12d3541249b"
];
  return (
    <div>
      <h1>Bike images</h1>
      <ul>
      {bikes.map((bike,index)=>{
       return <img key={index} src={bike} alt={`Bike ${index + 1}`} width="200px" height={'200px'} style={{display:'flex', justifyContent:'space-between'}}
        />

      })}
      </ul>
    </div>
  )
}

export default Example2
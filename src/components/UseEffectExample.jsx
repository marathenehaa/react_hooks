import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const UseEffectExample = () => {
const [count, setCount] = useState(0)
useEffect(()=>{
    console.log("Component Rendered");
})
  return (
    //use effect is react hook used to perform side effects in functional components

    //examples: Api Call, Update Documents, times, subscription
    <div>
        <h1>No or Without Dependency Array</h1>
        <div className="container">
        <h1>Count : {count}</h1>
        <button className='btn btn-primary' onClick={()=>setCount(count+1)}>+</button>
        </div>
    </div>
  )
}

export default UseEffectExample
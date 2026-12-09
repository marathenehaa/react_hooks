import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const UseEffectEmptyDarray = () => {
const [count, setCount] = useState(0)
useEffect(()=>{
    console.log("Component Rendered");
}, []);
  return (
    <div>
        <div>
        <h1>Empty Dependency Array</h1>
        <div className="container">
        <h1>Count : {count}</h1>
        <button className='btn btn-primary' onClick={()=>setCount(count+1)}>+</button>
        </div>
    </div>
    <hr />
    </div>
  )
}

export default UseEffectEmptyDarray
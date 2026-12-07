import React from 'react'
import { useState } from 'react'

const DisplayListArray = () => {
const [items, setItems] = useState(["HTML","CSS","BOOTSTRAP","JAVASCRIPT","REACT"]);
  return (
    <div>
        <div className="container">
            <h1>Technologies List</h1>
            {items.map((item, index) => (
                <p key={index}>{item}</p>
            ))}
        </div>
    </div>
  )
}

export default DisplayListArray
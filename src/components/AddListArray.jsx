import React from 'react'
import { useState } from 'react';

const AddListArray = () => {
const [items, setItems] = useState(["HTML","CSS"]);
const addItem = () => {
    setItems([...items,"React JS","Node JS"])
}
  return (
    <div>
        <div className="container">
            <h1>Technologies List</h1>
            {items.map((item, index) => (
                <p key={index}>{item}</p>
            ))}
            <button className='btn btn-success' onClick={addItem}>Add Technologies</button>
        </div>
    </div>
  )
}

export default AddListArray
import React from 'react'
import { useState } from 'react'

const NumberExample = () => {
const [count,setCount]=useState(0);
const [quantity,setQuantity]=useState(1);
const [price, setPrice]=useState(500);
  return (
    <div>
        <h2>Example Counter</h2>
        <div className="container">
            <div className="row">
                <div className="col-md-4">
                    <div className='card'>
                    <h3>Count: {count}</h3>
                    <button className='btn btn-success' onClick={() => setCount(count + 1)}>+</button>
                    <button className='btn btn-danger' onClick={() => setCount(count - 1)}>-</button>
                </div>
                </div>
                <div className="col-md-4">
                    <h3>Product Quantity</h3>
                    <h3>Product Quantity: {quantity}</h3>
                    <button className='btn btn-primary m-2' onClick={()=>setQuantity(quantity + 1)}>+</button>
                    <button className='btn btn-primary m-2' disabled={quantity === 1} onClick={()=>setQuantity(quantity - 1)}>-</button>
                </div>
                <div className="col-md-4">
                    <h3>Price Calculator</h3>
                    <h3>Price : {price}</h3>
                    <button className='btn btn-warning m-2' onClick={()=>setPrice(price + 100)}>+</button>
                    <button className='btn btn-warning m-2' disabled={price === 100} onClick={()=>setPrice(price - 100)}>-</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default NumberExample
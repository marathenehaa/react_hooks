import React from 'react'
import { useState } from 'react'

const InputState = () => {
const [name, setName] = useState("");
const [email, setEmail] = useState("");
  return (
    <div>
        <div className="container">
            <input className='form-control mt-5'
            placeholder='Enter Name'
            value={name} 
            onChange={(e) => setName(e.target.value)}/>

            <input className='form-control mt-5'
            placeholder='Enter Email'
            value={email} 
            onChange={(e) => setEmail(e.target.value)}/>


            <h3 className='mt-3'>Hello Its : {name}, My Email ID : {email} </h3>
        </div>
    </div>
  )
}

export default InputState
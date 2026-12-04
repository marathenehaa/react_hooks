import React from 'react'
import { useState } from 'react'

const StringExample = () => {
const [name, setname] = useState("Neha");
const [city, setCity] = useState("Pune");
  return (
    <div>
        <div className="container">
            <div className="row">
                <h1>Change Name</h1>
                <h4>Hello , {name}</h4>
                <button className='btn btn-primary col-md-4' onClick={()=>setname("Ananya")}>Change Name</button>
            </div>
            <div className="col-md-4">
                <h1>Change City Name</h1>
                <h4>My City Name is : {city}</h4>
                <button className='btn btn-success' onClick={()=>setCity("Jalgoan")}>Change City Name</button>
            </div>
        </div>
    </div>
  )
}

export default StringExample
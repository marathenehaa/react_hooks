import React from 'react'
import { useState } from 'react'

const EmployeeDetailsObject = () => {
const [employee, setemployee] = useState({
    name : "Neha Marathe",
    id : 211,
    designation : "Developer",
    salary : 25000
})
const updateSalary = () => {
    setemployee(prev => ({
        ...prev, 
        salary : prev.salary + 5000
    }))
}
  return (
    <div>
    <div>
        <div className="conatiner">
            <h1>{employee.name}</h1>
            <h2>{employee.id}</h2>
            <h2>{employee.designation}</h2>
            <h2>{employee.salary}</h2>
        <button className='btn btn-primary' onClick={(updateSalary)}>Update Age</button>

        </div>
    </div>
    </div>
  )
}

export default EmployeeDetailsObject
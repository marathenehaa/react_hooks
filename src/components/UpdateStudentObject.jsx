import React from 'react'
import { useState } from 'react'

const UpdateStudentObject = () => {
const [student, setStudent] = useState({
    name : "Neha", 
    age : 21,
    city : "Pune",
    course : "React"
});
const updateStudent = () => {
    setStudent({...student,
        age : 25
});
}
  return (
    <div>
        <div className="conatiner">
            <h1>{student.name}</h1>
            <h2>{student.age}</h2>
            <h2>{student.city}</h2>
            <h2>{student.course}</h2>
        <button className='btn btn-primary' onClick={updateStudent}>Update Age</button>

        </div>
    </div>
  )
}

export default UpdateStudentObject
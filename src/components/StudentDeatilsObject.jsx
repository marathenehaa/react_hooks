import React from 'react'
import { useState } from 'react'

const StudentDeatilsObject = () => {
const [student, setStudent] = useState({
    name : "Neha", 
    age : 21,
    city : "Pune",
    course : "React"
});
  return (
    <div>
        <div className="conatiner">
            <h1>{student.name}</h1>
            <h2>{student.age}</h2>
            <h2>{student.city}</h2>
            <h2>{student.course}</h2>
        </div>
    </div>
  )
}

export default StudentDeatilsObject
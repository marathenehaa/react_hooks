import React from 'react'
import { useState } from 'react'

const PracticeQuestions = () => {
const[count, setCount] = useState(0)
const[name, setName] = useState("")
const[email, setEmail] = useState("")
const[password, setPasword] = useState("")
const[showPassword, setShowPassword] = useState(false)
const[productItems, setProductItems] = useState(["Laptop","Mouse","KeyBoard"])
const[studentDetails, setStudentDetails] = useState({
  name : "Neha Marathe",
  rollno : 41,
  age : 21,
  course : "Full Stack"
})
const [ProductQuantity, setProductQuantity] = useState(1)
const [priceCalculation, setPriceCalculation] = useState(500)
const [searchEmployees, setSearchEmployees] = useState("")
const employees = ["Neha","Aniket","Sayali","Atul","Ananya","Ritesh","Nilesh","Poonam","Rahul","Sanket"]
const [backgroundColor, setBackgroundColor] = useState(false);
const [celsius, setCelsius] = useState(0);


const addProductItem = () => {
    setProductItems([...productItems,"HeadPhone","Pendrive"]);
}
const deleteProductItem = (index) => {
    setProductItems(productItems.filter((item, i) => i !== index));
}

const updateStudentDetails = () => {
  setStudentDetails({...studentDetails,
    rollno : 45,
    age : 22,
    course : "MERN Stack"
})
}

const filtered = employees.filter(employees => employees.toLowerCase().includes(searchEmployees.toLowerCase()))
  return (
    <div>
        {/* Count Example */}
        <div className="container mt-5 border border-2">
            <h1>1. Count Example</h1>
            <h3>Counter: {count}</h3>
            <button className='btn btn-primary m-1' onClick={()=>setCount(count + 1)}>Increment</button>
            <button className='btn btn-primary m-1' onClick={()=>setCount(count - 1)}>Decerement</button>
            <button className='btn btn-primary m-1' onClick={()=>setCount(0)}>Reset</button>
        </div>
        <hr />

        {/* Form Example */}
        <div className="container border border-2">
        <h1>2. Resgistration Form</h1>
        <input className='form-control mt-2'
        placeholder='Enter Name'
        value={name} 
        onChange={(e) => setName(e.target.value)}/>
        <input className='form-control mt-2'
        placeholder='Enter Email'
        value={email}
        onChange={(e) => setEmail(e.target.value)}/>
        <input className='form-control mt-2'
        type='password'
        placeholder='Enter Password'
        value={password}
        onChange={(e) => setPasword(e.target.value)}/>
        <button type='submit' className='btn btn-primary mt-3'>Register</button>
        </div>
        <hr />

        {/* show/hide password example */}
        <div className="container border border-2">
        <h1>3. Show/Hide Password</h1>
        <input type={showPassword ? "text" : "password"} className='form control mt-2' value="admin123" readOnly/>
        <br />
        <button className='btn btn-primary mt-3' onClick={()=>setShowPassword(!showPassword)}>
            {showPassword ? "Hide Pasword" : "Show Password"}
        </button>
        </div>
        <hr />

        {/* Add and Delete Product List Example */}
        <div className="container border border-2">
        <h1>4. Product List</h1>
        {productItems.map((item, index) => (
            <p key={index}>{item}</p>
        ))}
        <button className='btn btn-success' onClick={addProductItem}>Add Technologies</button>
        {productItems.map((item, index) => (
          <div key={index}>
            <p>{item}</p>
            <button 
              className="btn btn-success" 
              onClick={() => deleteProductItem(index)}>
              Delete Technologies
            </button>
        </div>
         ))}
    </div>
    <hr />

    <div className="container border border-2">
      <h1>5. Student Details</h1>
      <div className="row">
        <div className="col-md-6">
         <div className="card m-2 border border-5 border-dark">
          <h2> Name : {studentDetails.name}</h2>
          <h3> RollNo : {studentDetails.rollno}</h3>
          <h3> Age : {studentDetails.age}</h3>
          <h3> Course : {studentDetails.course}</h3>
          <button className='btn btn-primary m-3' onClick={updateStudentDetails}>Update Student Details</button>
         </div>
        </div>
      </div>
    </div>
    <hr />

    {/* shopping cart quantity and calculation example */}
    <div className="container border border-2">
      <h1>6. Shopping Cart Quantity and Calculation</h1>
         <div className="row">
          <div className="col-md-6 border border-3 border-dark">
              <h3>Product Quantity</h3>
              <h2>Product Quantity : {ProductQuantity}</h2>
              <button className='btn btn-primary m-2' onClick={()=>setProductQuantity(ProductQuantity + 1)}>+</button>
              <button className='btn btn-primary m-2' disabled={ProductQuantity === 1} onClick={()=>setProductQuantity(ProductQuantity - 1)}>-</button>
          </div>
          <div className="col-md-6 border border-3 border-dark">
            <h3>Product Price Calculation</h3>
            <h2>Price : {priceCalculation}</h2>
            <button className='btn btn-primary m-2' onClick={()=>setPriceCalculation(priceCalculation + 100)}>+</button>
            <button className='btn btn-primary m-2' onClick={()=>setPriceCalculation(priceCalculation - 100)}>-</button>
          </div>
         </div>
    </div>
    <hr />

    {/* search employees example */}
    <div className="container border border-2 ">
      <h1>7. Search Employees</h1>
      <input className='form-control m-2'
      placeholder='Search Employees'
      value={searchEmployees}
      onChange={(e)=>setSearchEmployees(e.target.value)} />
      {filtered.map((employees, index)=>(
        <p key={index}>{employees}</p>
      ))}
    </div>
    <hr />

      <div className="container">
        <h1>8. Background Changing Example</h1>
    <div className={`container p-5 ${
      backgroundColor === "red" ? "bg-danger text-white" : 
      backgroundColor === "green" ? "bg-success text-white" : 
      backgroundColor === "blue" ? "bg-primary text white" : 
      "bg-light text-dark"
    }`}>
      <h3>{backgroundColor ? `${backgroundColor.toUpperCase()} Background` : "Default Background"}</h3>

       <button className="btn btn-danger me-2" onClick={() => setBackgroundColor("red")}>Red</button>
       <button className="btn btn-success me-2" onClick={() => setBackgroundColor("green")}>Green</button>
       <button className="btn btn-primary me-2" onClick={() => setBackgroundColor("blue")}>Blue</button>

    </div>
    </div>
    <hr />

    <div className="container">
      <h3>9. Temprature Converter Example</h3>

       <input
          type="number"
          className="form-control mb-3"
          value={celsius}
          onChange={(e) => setCelsius(e.target.value)}
        />

        <h4>Fahrenheit: {(celsius * 9/5) + 32}</h4>
    </div>
    </div>
  )
}

export default PracticeQuestions
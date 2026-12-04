import React from 'react'
import { useState } from 'react'

const BooleanExample = () => {
const [showPassword, setShowPassword]=useState(false);
const [like, setLike] = useState(false);
  return (
    <div>
        <div className="container">
            <div className="row">
                <input type={showPassword ? "text" : "password"} className='form-control' value="admin123" readOnly/>
                <button className='btn btn-warning' onClick={()=>setShowPassword(!showPassword)}>
                    {showPassword ? "Hide password" : "Show password"}
                </button>
            </div>
        </div>
        <hr />

        <div className="container">
            <div className="row">
                <h3>{like ? "❤️ Like" : "Dislike 🖤"}</h3>
                <button className='btn btn-danger' onClick={()=>setLike(!like)}>
                    {like ? "Unlike" : "Like"}
                </button>
            </div>
        </div>
    </div>
  )
}

export default BooleanExample
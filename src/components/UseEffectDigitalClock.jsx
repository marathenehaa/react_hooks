import React, { useEffect, useState } from 'react'

const UseEffectDigitalClock = () => {
const [time, setTime] = useState(new Date());
useEffect(()=>{
    const clock = setInterval(()=>{
        setTime(new Date())
    },1000);

    return () => {
        clearInterval(clock);
    }
})
  return (
    <div>
        <h1>Digital Clock</h1>
        <h3 className='text-danger'>{time.toLocaleTimeString()}</h3>
        <h1>Date</h1>
        <h3 className='text-success'>{time.toLocaleDateString()}</h3>
    </div>
  )
}

export default UseEffectDigitalClock
import React from 'react'
import '../App.css';

const Contact = () => {
  return (
    <div className='app'>
      <h1>Contact</h1>
      <input type="text"  placeholder='Email' className='email' />
      <input type="text" placeholder='Password' className='password'/>
      <input type="number" placeholder='Phone number' className='phone'/>
      <button className='btn'>Save</button>
    </div>
  )
}

export default Contact
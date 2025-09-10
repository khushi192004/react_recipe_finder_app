import React from 'react'
import '../App.css';

const Signup = () => {
  return (
    <div className='app'>
      <h1>Sign Up</h1>
      <input type="text"  placeholder='Enter your Email' className='email' />
      <input type="text" placeholder='Enter your password' className='password'/>
      <button className='btn'>Sign Up</button>
    </div>
  )
}

export default Signup

import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export const Main = () => {
  return (
    <div   style={{backgroundColor:"lightgray",width:"400px",height:"300px",margin:"40px",textAlign:"center"}}>
    
        <Link to="/"  className='nav-link'>Main</Link>
        <Link to="/home" className='nav-link'>Home</Link>
        <Link to="/about" className='nav-link'>About</Link>
        <Link to="/products" className='nav-link'>Products</Link>
        <Link to="/login" className='nav-link'>Login</Link>
        <Outlet/>
        
    </div>
  )
}

import React from 'react'
import logo from '../assets/todo-logo.png'

const Navbar = () => {
  return (
    <nav className='flex text-[#fdda64]  bg-[#0b222c] justify-between px-3  z-50 shadow-xl'>
     <div className="logo flex items-center gap-4 cursor-pointer">
        <img src={logo} className='w-20' alt="Todo list logo" /> <span className='text-3xl '>iTask Manager</span>
     </div>
     <ul className=' flex items-center gap-7'>
        <li className='decoration-none hover:text-[#caa62f] cursor-pointer hover:underline text-xl'>Home</li>
        <li className='decoration-none hover:text-[#caa62f] cursor-pointer hover:underline text-xl'>Your Tasks</li>
     </ul>
    </nav>
  )
}

export default Navbar
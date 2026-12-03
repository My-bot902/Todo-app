import React, { useState } from 'react'
import logo from '../assets/todo-logo.png'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className='bg-[#0b222c] text-[#fdda64] px-4 md:px-8 py-2 z-50 shadow-xl relative'>
      <div className='flex justify-between items-center'>
        
        {/* Logo & Brand Name */}
        <div className="logo flex items-center gap-2 md:gap-4 cursor-pointer">
          <img src={logo} className='w-12 md:w-20' alt="Todo list logo" /> 
          <span className='text-xl sm:text-2xl md:text-3xl font-semibold'>iTask Manager</span>
        </div>

        {/* Desktop Menu (Hidden on mobile) */}
        <ul className='hidden md:flex items-center gap-7'>
          <li className='hover:text-[#caa62f] cursor-pointer hover:underline text-xl transition-colors'>
            Home
          </li>
          <li className='hover:text-[#caa62f] cursor-pointer hover:underline text-xl transition-colors'>
            Your Tasks
          </li>
        </ul>

        {/* Hamburger Button (Visible only on mobile) */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className='md:hidden p-2 rounded focus:outline-none hover:bg-[#133645]'
          aria-label="Toggle Menu"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <ul className='md:hidden flex flex-col gap-4 pt-4 pb-3 border-t border-[#184356] mt-2'>
          <li 
            onClick={() => setIsOpen(false)} 
            className='hover:text-[#caa62f] cursor-pointer text-lg px-2'
          >
            Home
          </li>
          <li 
            onClick={() => setIsOpen(false)} 
            className='hover:text-[#caa62f] cursor-pointer text-lg px-2'
          >
            Your Tasks
          </li>
        </ul>
      )}
    </nav>
  )
}

export default Navbar

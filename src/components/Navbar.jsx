import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between items-center bg-white/10 backdrop-blur-md border-b border-white/20 text-white py-3 px-8 shadow-sm sticky top-0 z-50'>
      <div className="logo cursor-pointer group">
        <span className='font-bold text-2xl tracking-tighter group-hover:text-violet-200 transition-colors'>iTask</span>
      </div>
      <ul className="flex gap-8 font-medium">
        <li className='cursor-pointer text-white/80 hover:text-white transition-all transform hover:-translate-y-0.5'>Home</li>
        <li className='cursor-pointer text-white/80 hover:text-white transition-all transform hover:-translate-y-0.5'>My Tasks</li>
      </ul>
    </nav>
  )
}

export default Navbar
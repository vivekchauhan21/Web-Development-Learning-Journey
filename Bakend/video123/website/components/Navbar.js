import React from 'react'

const Navbar = () => {
    return (
        <nav className='flex justify-between px-4 bg-slate-800 text-white py-4'>
            <div className='logo-font-bold'>Facebook</div>
            <ul>
                <a href='/'><li>Home</li></a>
                <a href='/'><li>About</li></a>
                <a href='/'><li>Contact</li></a>
            </ul>
        </nav> 
  )
}

export default Navbar

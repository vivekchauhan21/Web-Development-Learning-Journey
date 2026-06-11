import React from 'react'
import { NavLink } from 'react-router-dom' // 👈 Fixed: Imported NavLink correctly

const Navbar = () => {
  return (
    <div>
      <nav> 
        <ul>
          {/* Your active class logic is perfectly correct now that NavLink is imported! */}
          <NavLink className={(e) => e.isActive ? "red" : ""} to="/home"><li>Home</li></NavLink>
          <NavLink className={(e) => e.isActive ? "red" : ""} to="/login"><li>Login</li></NavLink>
          <NavLink className={(e) => e.isActive ? "red" : ""} to="/contact"><li>Contact</li></NavLink>
          <NavLink className={(e) => e.isActive ? "red" : ""} to="/services"><li>Services</li></NavLink>
          <NavLink className={(e) => e.isActive ? "red" : ""} to="/about"><li>About</li></NavLink>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
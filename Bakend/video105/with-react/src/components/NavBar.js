import React from 'react'
import Footer from './Footer'
const NavBar = (props) => {
  return (
    <div>
      <div className="logo">{props.logotext}</div>
      <ul>
        <li>Home</li>
        <li>Contact Us</li>
        <li>About</li>
      </ul>
      <Footer/>
    </div>
  )
}

export default NavBar

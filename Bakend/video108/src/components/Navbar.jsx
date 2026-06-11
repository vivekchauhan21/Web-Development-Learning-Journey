import React, { useEffect, useState } from 'react'

const Navbar = ({ color }) => {
const [count, setCount] = useState(0)

  useEffect(() => {
    alert("Hey I will run on every render")
  }, [])

  useEffect(() => {
    alert("Hey welcome to my page this is my first render")
  }, [count])

  useEffect(() => {
    alert("Hey I am running because Color was changed")
  }, [color])


  return (
    <div>
      I am a Navbar of {color} color
    </div>
  )
}

export default Navbar

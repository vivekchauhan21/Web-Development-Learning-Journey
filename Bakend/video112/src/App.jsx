import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [name, setname] = useState("Vivek")
  const handleClick = () => {
    alert("Hey I am clicked")
  }
  
  const handleMouseOver = () => {
    alert("Hey I am MouseOver")
  }
  
  const handleMouseOver = (e) => {
  setName(e.target.value)
  }
  return (
    <>
     <div className="button">
      <button onClick={handleClick}>click me</button>
     </div>
     <dev className="red" onMouseOver={handleMouseOver}>
      I am a red div
     </dev>
     <input type="text" />
    </>
  )
}

export default App

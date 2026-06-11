import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Login from './components/Login'
import user from './components/user'
// Import your other components here:
// import Contact from './components/Contact'
// import Services from './components/Services'
// import About from './components/About'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  const router = createBrowserRouter([
    {
      path: "/",
      element: <><Navbar /><Home /></>,
      // Optional: This catches any future typos or missing pages gracefully
      errorElement: <><Navbar /><div style={{padding: "20px", textTransform: "uppercase"}}>404 Page Not Found</div></>
    },    
    {
      path: "/home",
      element: <><Navbar /><Home /></>
    },
    {
      path: "/login",
      element: <><Navbar /><Login /></>
    },
    {
      path: "/contact",
      element: <><Navbar /><div>Contact Page Placeholder</div></> // Swap out with <Contact /> when ready
    },
    {
      path: "/services",
      element: <><Navbar /><div>Services Page Placeholder</div></> // Swap out with <Services /> when ready
    },
    {
      path: "/about",
      element: <><Navbar /><div>About Page Placeholder</div></> 
    },
    {
      path: "/user/:username",
      element: <><Navbar /><div>user Page Placeholder</div></> 
    }
  ])

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
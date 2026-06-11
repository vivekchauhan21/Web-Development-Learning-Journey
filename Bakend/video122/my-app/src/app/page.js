// import { useState, useEffect } from "react"; \
import Image from "next/image";
import fs from "fs/promises"
import Navbar from "../../components/Navbar";


export default function Home() {
  // const [count, setCount] = useState(0)
  console.log("Hey I am Vivek")
  let a = fs.readFile(".gitignore")
  a.then(e=>{console.log(e.toString())})
  return (
    <div>
      <Navbar/>
      I am Component 
      {/* {count} */}
      <br />
      {/* <button className="black" onClick={()=> setCount(count+1)}>click me!!</button> */}
    </div>
  );
}

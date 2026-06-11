import { useState } from 'react'
import './App.css'
import { useForm } from "react-hook-form";


function App() {
  const { register, formState: { isSubmitting }, setError
    , handleSubmit, watch, formState: { errors } } = useForm();

  const delay = (d) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve()
      }, d * 1000);
    })
  }

  const onSubmit = async (data) => {
    // await delay(4) 
    let r = await fetch("http://localhost:3000/")
    let res = await r.text()
    console.log(data, res)
    // if (data.username !== "shubham") {
    //   setError("myform", {message: "Your form is not in good order because credentials are invalid "})
    // }
    //  if(data.username == "rohan"){
    //    setError("blocked", {message: "Sorry!! this user is blocked"})
    // }
  }
  return (
    <>
      {isSubmitting && <div>Loading...</div>}
      <div className="container">
        <form action="" onSubmit={handleSubmit(onSubmit)}>
          <input placeholder='username' {...register("username", { required: { value: true, message: "This field is required" }, minLength: { value: 3, message: "Min length is 3" }, maxLength: { value: 8, message: "Max length is 8" } })} type="text" />
          {errors.username && <div className='red'>{errors.username.message}</div>}
          <br />
          <input placeholder='password' {...register("password", { minLength: { value: 7, message: "Min length is 7" } })}
            type="password" />
          {errors.password && <div className='red'>{errors.password.message}</div>}

          <br />
          <input disabled={isSubmitting} type="submit" value="submit" />
          {errors.myform && <div className='red'>{errors.myform.message}</div>}
          {errors.blocked && <div className='red'>{errors.blocked.message}</div>}
        </form>
      </div>
    </>
  )
}

export default App

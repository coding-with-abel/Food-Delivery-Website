import React, { useState,useEffect, useContext } from 'react'
import './Login.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/StoreContext'
import axios from "axios"

const Login = ({setShowLogin}) => {

  const {url,setToken} = useContext(StoreContext)

    const [currState, setCurrState] = useState("Login")
    const [data, setData] = useState({
      name:"",
      email:"",
      password:""
    })

    useEffect(() => {
  if (setShowLogin) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}, [setShowLogin]);

 
    const onChangeHandler = (event) => {
      const name = event.target.name;
      const value = event.target.value;
      setData(data=>({...data,[name]:value}))
    }

    const onLogin = async (event) => {
      event.preventDefault();

      let newUrl = url;
      let payload = {};

      if (currState==="Login") {
        newUrl += "/api/user/login";
        payload = {
          email: data.email,
          password: data.password,
        };
      }
      else{
        newUrl += "/api/user/register";
        payload = data;
      }

      const response = await axios.post(newUrl,payload);

      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem("token",response.data.token);
        setShowLogin(false)
      }
      else{
        alert(response.data.message)
      }
    };

    useEffect(() => {
  setData({
    name: "",
    email: "",
    password: "",
  });
}, [currState]);



  return (
    <div className='login'>
      <form onSubmit={onLogin} className="login-container">
        <div className="login-title">
            <h2>{currState}</h2>
            <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" />
        </div>
        <div className="login-input">
            {currState==="Login"?<></>:<input name='name' onChange={onChangeHandler} value={data.name} type="text" placeholder='Your name' required />}
            
            <input name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Your email' required />
            <input name='password' onChange={onChangeHandler} value={data.password} type="password" placeholder='Password' required />
        </div>
        <button type='submit'>{currState==="Sign Up"?"Create account":"Login"}</button>
        <div className="login-condition">
            <input type="checkbox" required />
            <p>By continuing, i agree to the terms of use & privacy policy.</p>
        </div>
        {currState==="Login" 
        ?<p>Create a new account? <span onClick={()=>setCurrState("Sign Up")}>Click here</span> </p>
        :<p>Already have an account? <span onClick={()=>setCurrState("Login")}>Login here</span> </p> }
        
        
      </form>
    </div>
  )
}

export default Login

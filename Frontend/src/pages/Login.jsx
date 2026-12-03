import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigate, Link } from 'react-router-dom';
import API from '../components/api';
import { jwtDecode } from "jwt-decode"

function Login() {
  const location = useLocation();
  const [logindata, setLogindata] = useState({
    email: " ",
    password: " "
  })
  const navigate = useNavigate();
  function handlechange(e){
    e.preventDefault();
    setLogindata({
      ...logindata,
      [e.target.name]:e.target.value
    })
  }
  const formsubmit = async (e) => {
    // const registerdata = location.state
    /* console.log("Login data", logindata)
    console.log("Register data", registerdata)
    if(logindata.email===registerdata.email && logindata.password===registerdata.password){
      console.log("if success")
      navigate("/dashboard", {
        state: logindata
      })
    }else{
      console.log("Inavalid crendentials")
    }
      */
     e.preventDefault();
     try{
      const response = await API.post("/api/auth/login", logindata)
      if(response.data.success === true){
        localStorage.setItem("token",response.data.token)
        const decode = jwtDecode(response.data.token)
        if(decode.role === "admin"){
        alert("Login successful")
        navigate("/admin/userdetails", {state: response.data.message})
      }
      else{
        alert("Login successful")
        navigate("/dashboard",{state: response.data.message})
      }
      }
    }catch(error){
      console.log(error.response.data)
     }
  }
  return ( 
    <div className="min-h-screen bg-slate-50 flex justify-center items-center p-6">
    <form onSubmit={formsubmit} className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

    <h1 className="text-3xl font-bold text-indigo-600 text-center mb-6">SplitSync</h1>
    <h2 className="text-2xl font-semibold text-slate-800 text-center mb-2">Welcome Back!</h2>
    <p className="text-slate-500 text-sm text-center mb-8">Login to manage your shared expenses.</p>
    
       <label className="block text-sm font-medium text-slate-700 mb-2">
          Email</label>
       <input type="email" placeholder="Enter your email" required name="email" onChange={handlechange} 
        className="w-full border border-slate-300 p-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"/>

       <label className="block text-sm font-medium text-slate-700 mb-2">
          Password</label>
       <input type="password" placeholder="Enter your password" required name="password" onChange={handlechange} 
        className="w-full border border-slate-300 p-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"/>

      <button type="submit" className="w-full bg-indigo-600 text-white p-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200">
        Login</button> 
        
      <p className="text-sm text-slate-500 text-center mt-6">Don't have an account?<Link to="/" className="text-indigo-600 font-semibold hover:underline">
        Register</Link></p>
    </form>
    </div>
   );
}

export default Login

import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Signup(){

  const navigate = useNavigate();

  const [form,setForm] = useState({
    name:"",
    email:"",
    password:""
  });

  const handleChange=(e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  }

  const handleSubmit=async(e)=>{
    e.preventDefault();

    try{

      await axios.post(
        "http://localhost:5000/api/auth/signup",
        form
      );

      alert("Signup successful");
      navigate("/login");

    }catch{
      alert("Signup failed");
    }
  }

  return(

    <div style={{
      backgroundColor:"#d8ecff",
      height:"100vh",
      display:"flex",
      flexDirection:"column",
      alignItems:"center"
    }}>

      <h1 style={{marginTop:"40px"}}>
        Account Management System
      </h1>

      <div style={{
        marginTop:"80px",
        background:"#ffffff",
        padding:"30px",
        borderRadius:"10px",
        width:"300px",
        textAlign:"center",
        boxShadow:"0 0 10px rgba(0,0,0,0.1)"
      }}>

        <h2>Signup</h2>

        <form onSubmit={handleSubmit}>

          <input
            name="name"
            placeholder="Name"
            onChange={handleChange}
            style={{width:"100%",margin:"10px 0",padding:"8px"}}
          />

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            style={{width:"100%",margin:"10px 0",padding:"8px"}}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            style={{width:"100%",margin:"10px 0",padding:"8px"}}
          />

          <button
            style={{
              width:"100%",
              padding:"10px",
              background:"#0077ff",
              color:"white",
              border:"none",
              borderRadius:"5px"
            }}
          >
            Signup
          </button>

        </form>

        <p style={{marginTop:"15px"}}>

          Already have an account?

          <Link to="/login">
            {" "}Login
          </Link>

        </p>

      </div>

    </div>

  )
}
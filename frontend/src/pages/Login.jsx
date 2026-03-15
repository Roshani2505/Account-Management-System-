
import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form,setForm] = useState({
    email:"",
    password:""
  });

  const [loading,setLoading] = useState(false);

  const handleChange = (e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  }

  const handleSubmit = async(e)=>{
    e.preventDefault();

    setLoading(true);

    try{

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      console.log("LOGIN RESPONSE:",res.data);

      if(res.data.token){

        login(res.data.token);

        localStorage.setItem("token",res.data.token);

        alert("Login successful");

        navigate("/dashboard");

      }else{

        alert(res.data.message || "Login failed");

      }

    }catch(error){

      console.log("LOGIN ERROR:",error);

      if(error.response){
        alert(error.response.data.message);
      }else{
        alert("Server not responding");
      }

    }

    setLoading(false);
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
        boxShadow:"0 0 10px rgba(0,0,0,0.1)",
        width:"300px",
        textAlign:"center"
      }}>

        <h2>Login</h2>

        <form onSubmit={handleSubmit}>

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
            style={{width:"100%",margin:"10px 0",padding:"8px"}}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
            style={{width:"100%",margin:"10px 0",padding:"8px"}}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width:"100%",
              padding:"10px",
              background:"#0077ff",
              color:"white",
              border:"none",
              borderRadius:"5px",
              cursor:"pointer"
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p style={{marginTop:"15px"}}>

          If not registered?

          <Link to="/signup" style={{color:"#0077ff"}}>
            {" "}Signup
          </Link>

        </p>

      </div>

    </div>

  );
}


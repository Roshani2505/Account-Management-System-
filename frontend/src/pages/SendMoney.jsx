
import { useEffect, useState } from "react";
import axios from "axios";

export default function SendMoney(){

  const [users,setUsers] = useState([]);
  const [receiver,setReceiver] = useState("");
  const [amount,setAmount] = useState("");

  const token = localStorage.getItem("token");

  useEffect(()=>{

    axios.get(
      "http://localhost:5000/api/users"   // correct endpoint
    )
    .then(res=>{
      setUsers(res.data);
    })
    .catch(err=>{
      console.log("User fetch error:",err);
    });

  },[]);

  const sendMoney = async()=>{

    if(!receiver){
      alert("Please select user");
      return;
    }

    if(!amount){
      alert("Enter amount");
      return;
    }

    try{

      await axios.post(
        "http://localhost:5000/api/account/transfer",
        {
          receiver_id:receiver,
          amount:Number(amount)
        },
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );

      alert("Transfer successful");

      setAmount("");
      setReceiver("");

    }catch(err){

      console.log(err);

      alert("Transfer failed");

    }

  };

  return(

    <div className="app-container">

      <h1 className="title">Account Management System</h1>

      <div className="card">

        <h2>Send Money</h2>

        <select
          className="input"
          value={receiver}
          onChange={(e)=>setReceiver(e.target.value)}
        >

          <option value="">Select User</option>

          {users.map((u)=>(
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}

        </select>

        <input
          className="input"
          placeholder="Amount"
          value={amount}
          onChange={(e)=>setAmount(e.target.value)}
        />

        <button
          className="button"
          onClick={sendMoney}
        >
          Send
        </button>

      </div>

    </div>
  );

}


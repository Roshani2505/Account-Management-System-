import { useEffect, useState } from "react";
import axios from "axios";

export default function Statement(){

const [transactions,setTransactions] = useState([]);

const token = localStorage.getItem("token");

useEffect(()=>{

fetchTransactions();

},[]);

const fetchTransactions = async()=>{

try{

const res = await axios.get(
"http://localhost:5000/api/account/statement",
{
headers:{
Authorization:`Bearer ${token}`
}
}
);

setTransactions(res.data);

}catch(err){

console.log(err);

}

};

return(

<div className="app-container">

<h1 className="title">Account Management System</h1>

<div className="card">

<h2>Account Statement</h2>

<table style={{width:"100%",marginTop:"20px"}}>

<thead>

<tr>
<th>Date</th>
<th>Type</th>
<th>Amount</th>
<th>Sender</th>
<th>Receiver</th>
</tr>

</thead>

<tbody>

{transactions.map((t)=>(

<tr key={t.id}>

<td>{new Date(t.created_at).toLocaleDateString()}</td>

<td
style={{
color:t.transaction_type==="credit"?"green":"red"
}}
>
{t.transaction_type}
</td>

<td>₹{t.amount}</td>

<td>{t.sender_id}</td>

<td>{t.receiver_id}</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

)

}
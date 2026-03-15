import bcrypt from "bcryptjs";
import { supabase } from "../config/supabaseClient.js";
import generateToken from "../utils/generateToken.js";


// ================= SIGNUP =================

export const signup = async (req,res)=>{

try{

const {name,email,password} = req.body;

// check user exist
const {data:existing} = await supabase
.from("users")
.select("*")
.eq("email",email)
.single();

if(existing){
return res.status(400).json({message:"User already exists"});
}

// hash password
const hashedPassword = await bcrypt.hash(password,10);

const {data,error} = await supabase
.from("users")
.insert([
{
name,
email,
password:hashedPassword,
balance:10000
}
])
.select();

if(error){
return res.status(400).json({message:error.message});
}

res.json({message:"Signup successful"});

}catch(err){

res.status(500).json({message:"Server error"});

}

};



// ================= LOGIN =================

export const login = async (req,res)=>{

try{

const {email,password} = req.body;

const {data:user,error} = await supabase
.from("users")
.select("*")
.eq("email",email)
.single();

if(error || !user){
return res.status(400).json({message:"User not found"});
}

let validPassword = false;

// try bcrypt compare
try{
validPassword = await bcrypt.compare(password,user.password);
}catch{}

// fallback for plain text passwords
if(!validPassword && password !== user.password){
return res.status(400).json({message:"Invalid password"});
}

const token = generateToken(user.id);

res.json({
message:"Login successful",
token
});

}catch(err){

res.status(500).json({message:"Server error"});

}

};

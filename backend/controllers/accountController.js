import { supabase } from "../config/supabaseClient.js";

export const getBalance = async (req, res)=>{
    const {data} = await supabase
    .from ("users")
    .select("balance")
    .eq("id", req.user.id)
    .single();

    res.json(data);
};

export const getUsers= async (req, res)=>{
    const {data} = await supabase.from("users").select("id,name,email");
    res.json(data);
};

export const transferMoney= async (req, res)=>{
    const {receiver_id, amount}= req.body;

    const {data:sender}= await supabase
    .from("users")
    .select("*")
    .eq("id". req.user.id)
    .single();


    if (sender.balance< amount)
        return res.status(400).json({message:"Insufficient balance"});

    const {data: receiver} = await supabase
    .from("users")
    .select("*")
    .eq("id", receiver_id)
    .single();


    if (!receiver)
        return res.status(400).json({message:"Recieber Not Found"});

    await supabase
    .from("users")
    .update({balance: sender.balance-amount})
    .eq("id", sender.id);

    await supabase
    .from("users")
    .update({balance: receiver.balance + amount})
    .eq("id", receiver.id);

    await supabase.from ("transaction").insert([
        {
            sender_id:sender.id,
            receiver_id:receiver_id,
            amount,
            transaction_type: "debit",
        },
        {
            sender_id: sender.id,
            receiver_id: receiver.id,
            amount,
            transaction_type:"credit,"
        },
    ]);
    res.json({message:"Transfer successful"});
};

export const getStatement = async (req, res) => {
    const {data}= await supabase
    .from("transactions")
    .select("*")
    .or(`sender_id.eq.${req.user.id}, reciever_id.eq.${req.user.id}`)
    .order("created_at", {ascending: false});

    res.json(data);
};

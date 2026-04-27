import React, { useState, useEffect } from "react";
import {useNavigate} from 'react-router-dom';//it is a hook and use for redirect

const SignUp = ()=>{
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const navigate = useNavigate();

    useEffect(()=>{
        const auth = localStorage.getItem('user');
        if(auth){
            navigate('/');
        }
    })

    let collectData = async () =>{
        console.log(name,email,password);
        let result = await fetch('http://localhost:3200/register',{
            method:'post',
            body:JSON.stringify({name,email,password}),//promise returen kar rha hai to await karna padega
            headers:{
                'Content-Type':'application/json'
            },
        });
        result = await result.json();//promise returen kar rha hai to await karna padega
        console.log(result);
        localStorage.setItem("user",JSON.stringify(result.result));
        localStorage.setItem("token",JSON.stringify(result.auth));
        navigate('/');
    }

    return(
        <div className="register">
            <h1 className="title">Register</h1>
            <input 
                className="inputBox" 
                type="text" 
                value={name} 
                onChange={(e)=>setName(e.target.value)} 
                placeholder="Enter Name"
            />
            <input 
                className="inputBox" 
                type="email" 
                value={email} 
                onChange={(e)=>setEmail(e.target.value)} 
                placeholder="Enter Email"
            />
            <input 
                className="inputBox" 
                type="password" 
                value={password} 
                onChange={(e)=>setPassword(e.target.value)} 
                placeholder="Enter Password"
            />
            <button onClick={collectData} className="appButton" type="button">Sign Up</button>
        </div>
    )
}

export default SignUp;
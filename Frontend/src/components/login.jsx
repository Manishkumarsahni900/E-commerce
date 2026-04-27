import React, {useEffect} from "react";
import {useNavigate} from "react-router-dom";
const Login= ()=>{
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const navigate = useNavigate();
    useEffect(()=>{
        const auth = localStorage.getItem('user');
        if(auth){
            navigate('/'); 
        }
    },[])

    const handleLogin = async ()=>{
        console.log("email, password",email,password);
        let result = await fetch('http://localhost:3200/login',{
            method:'post',
            body:JSON.stringify({email,password}),
            headers:{
                'Content-Type':'application/json'
                //Ye server ko batata hai: “Main jo data bhej raha hoon wo JSON format me hai”
            }
        });
        result = await result.json();
        console.log(result);
        if(result.auth){
            localStorage.setItem("user",JSON.stringify(result.user));
            localStorage.setItem("token",JSON.stringify(result.auth));
            navigate('/');
        }else{
            alert("Please enter correct details");
        }
    }
    return(
        <div className="login">
            <h1 className="title">Login</h1>
            <input 
                type="text" 
                className="inputBox" 
                placeholder="Enter Email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input 
                type="password" 
                className="inputBox" 
                placeholder="Enter Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)} 
            />
            <button onClick={handleLogin} className="appButton" type="button">Login</button>
        </div>
    )
}

export default Login;
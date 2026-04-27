import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AddProduct = ()=>{
    let [name, setName] = useState('');
    let [price, setPrice] = useState('');
    let [category, setCategory] = useState('');
    let [company, setCompany] = useState('');
    let [error, setError] = useState('');

    const navigate = useNavigate();
    const addProduct = async()=>{
        console.log(!name);
        if(!name || !price || !category || !company){
            setError(true);
            return false;
        }
        console.log(name,price,category,company);
        const userId = JSON.parse(localStorage.getItem('user'))._id;
        let result = await fetch('http://localhost:3200/add-product', {
            method:'post',
            body:JSON.stringify({name,price,category,company}),
            headers:{
                'Content-Type':'application/json',
                authorization:`bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        })
        result = await result.json();
        console.log(result);
        navigate('/');
    }

    return (
        <div className="add-product">
            <h1 className="title">Add Product</h1>
            <input 
                type="text" 
                value={name}
                onChange={(e)=>setName(e.target.value)}
                placeholder="Enter Product Name"
                className="inputBox"
            />
            {error && !name && <span className="inputError">Enter valid name</span>}
            <input 
                type="text" 
                value={price}
                onChange={(e)=>setPrice(e.target.value)}
                placeholder="Enter Product Price"
                className="inputBox"
                required
            />
            {error && !price && <span className="inputError">Enter valid price</span>}
            <input 
                type="text" 
                value={category}
                onChange={(e)=>setCategory(e.target.value)}
                placeholder="Enter Product Category"
                className="inputBox"
            />
            {error && !category && <span className="inputError">Enter valid category</span>}
            <input 
                type="text" 
                value={company}
                onChange={(e)=>setCompany(e.target.value)}
                placeholder="Enter Product Company"
                className="inputBox"
            />
            {error && !company && <span className="inputError">Enter valid company</span>}
            <button onClick={addProduct} className="appButton">Add Product</button>
        </div>
    )
}

export default AddProduct;
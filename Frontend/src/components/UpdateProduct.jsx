import React, { useState, useEffect } from "react";
import {useParams,useNavigate} from 'react-router-dom';//hook


const UpdateProduct = ()=>{
    let [name, setName] = useState('');
    let [price, setPrice] = useState('');
    let [category, setCategory] = useState('');
    let [company, setCompany] = useState('');

    const params = useParams();
    const navigate = useNavigate();

    useEffect(()=>{
        getProductDetails();
    },[])

    const getProductDetails = async()=>{
        // console.log(params);
        let result = await fetch(`http://localhost:3200/product/${params.id}`,{
            headers:{
                authorization:`bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        result = await result.json();
        setName(result.name);
        setPrice(result.price);
        setCategory(result.category);
        setCompany(result.company);
    }

    const updateProduct = async()=>{
        console.log(name,price,category,company);
        let result = await fetch(`http://localhost:3200/product/${params.id}`,{
            method:'put',
            body:JSON.stringify({name,price,category,company}),
            headers:{
                'Content-Type':'application/json',
                authorization:`bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        result = await result.json();
        console.log(result);
        navigate('/');
    }

    return (
        <div className="add-product">
            <h1 className="title">Update Product</h1>
            <input 
                type="text" 
                value={name}
                onChange={(e)=>setName(e.target.value)}
                placeholder="Enter Product Name"
                className="inputBox"
            />
            <input 
                type="text" 
                value={price}
                onChange={(e)=>setPrice(e.target.value)}
                placeholder="Enter Product Price"
                className="inputBox"
            />
            <input 
                type="text" 
                value={category}
                onChange={(e)=>setCategory(e.target.value)}
                placeholder="Enter Product Category"
                className="inputBox"
            />
            <input 
                type="text" 
                value={company}
                onChange={(e)=>setCompany(e.target.value)}
                placeholder="Enter Product Company"
                className="inputBox"
            />
            <button onClick={updateProduct} className="appButton">Update Product</button>
        </div>
    )
}

export default UpdateProduct;
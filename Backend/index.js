const express = require("express");
const cors = require("cors");
require("./db/config");
const User = require("./db/User");
const Product = require("./db/Product");
const app = express();

const jwt = require('jsonwebtoken');//for authentication
const jwtKey = "e-commerce";

app.use(express.json());
app.use(cors());//to allow cross origin requests

//register user
app.post("/register",async(req,resp)=>{
    let user = new User(req.body);
    let result = await user.save();
    result = result.toObject();
    delete result.password;
    jwt.sign({result},jwtKey,{expiresIn:"2h"},(err,token)=>{
        if(err){
            resp.send({result:"Something went wrong"});
        }else{
            resp.send({result,auth:token});
        }
    })
})

//login user
app.post("/login",async (req,resp)=>{
    if(req.body.password && req.body.email){
        let user = await User.findOne(req.body).select("-password");
        if(user){
            jwt.sign({user},jwtKey,{expiresIn:"2h"},(err,token)=>{
                if(err){
                    resp.send({result:"Something went wrong"});
                }else{
                    resp.send({user,auth:token});
                }
            })
        }else{
            resp.send({result:"No user found"});
        }
    }else{
        resp.send({result:"No user found"});
    }
})

//add product
app.post("/add-product", verifyToken,async(req, resp)=>{
    let product = new Product(req.body);
    let result = await product.save();
    resp.send(result);
});

//get all products
app.get("/products",verifyToken, async(req,resp)=>{
    let products = await Product.find();
    if(products.length > 0){
        resp.send(products);
    }else{ 
        resp.send({result:"No products found"});
    }
});

//delete product
app.delete("/product/:id", verifyToken,async (req,resp)=>{
    const result = await Product.deleteOne({_id:req.params.id});
    resp.send(result);
});

//update product
app.get("/product/:id",verifyToken, async (req,resp)=>{
    let result = await Product.findOne({_id:req.params.id});
    if(result){
        resp.send(result)
    }else{
        resp.send({result:"No product found"});
    }
})

//update product 
app.put("/product/:id",verifyToken,async(req,resp)=>{
    let result = await Product.updateOne(
        {_id:req.params.id},
        {$set:req.body}
    );
    resp.send(result);
})

//search
app.get("/search/:key", verifyToken,async(req,resp)=>{
    let result = await Product.find({
        "$or":[
            {name:{$regex:req.params.key}},
            {company:{$regex:req.params.key}},
            {category:{$regex:req.params.key}}
        ]
    });
    resp.send(result);
})

function verifyToken(req,resp,next){
    let token = req.headers['authorization'];
    if(token){
        token = token.split(' ')[1];
        jwt.verify(token,jwtKey,(err, valid)=>{
            if(err){
                resp.status(401).send({result:"Please provide valid token"});
            }else{
                next();
            }
        })
        req.token = token;
    }else{
        resp.status(403).send({result:"Please add token with header"});
    }
}

app.listen(3200);  
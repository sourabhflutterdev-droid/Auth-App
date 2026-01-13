const express=require('express');
const app=express();
const user=require('../src/usermodel');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');


app.post('/signup',async(req,res)=>{
    try{
        const {email,password,username}=req.body;
        if(!email || !password || !username){
            return res.status(401).json({
                message:"Enter Required Field's"
            })
        }
        const existinguser=await user.findOne({email});
        if(existinguser){
            return res.status(400).json({
                message:"User Already Exists"
            })
        }
        const hashedpassword=await bcrypt.hash(password,10);
        const data=new user({
            email:email,
            password:hashedpassword,
            username:username
        });
        const response=await data.save();
        return res.status(201).json({
            message:"User Created",
            response:response
        })
    }
    catch(ex){
        return res.status(500).json({
            message:"internal server error"
        })
    }
});

// Bcrypt

app.post('/signin',async(req,res)=>{
    try{
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(401).json({
                message:"Enter Required Field's"
            })
        }
        const existinguser=await user.findOne({email});
        if(!existinguser){
            return res.status(400).json({
                message:"User Doesn't Exists"
            })
        }
        const isMatch=await bcrypt.compare(password,existinguser.password);
        if(!isMatch){
            return res.status(400).json({
                message:"Password's Doesn't Match"
            })
        }
        const token=jwt.sign({
            id:existinguser._id
        },'sfnchsijfniuarehgfbjavjkgaheriuaherrrrrrrikhnrbkgj',{expiresIn:'90d'});
        return res.status(201).json({
            message:"Sign In Success",
            response:existinguser,
            token:token
        })
    }
    catch(ex){
        return res.status(500).json({
            message:"internal server error"
        })
    }
})

app.get('/getuser',async(req,res)=>{
    try{
        const data=await user.find();
        return res.status(200).json({
            data:data
        })
    }
    catch(ex){
        return res.status(500).json({
            message:"internal server error"
        })
    }
})

module.exports=app;
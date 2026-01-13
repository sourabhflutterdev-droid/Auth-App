const express=require('express');
const app=express();
require('./src/db');
const authroutes=require('./src/signup');
app.use(express.json());
app.use('/auth',authroutes);

//1000 to 9000 PORTS
app.listen(4000,(req,res)=>{
    console.log(`Server is Running on PORT`);
})
const mongoose=require('mongoose');
const userSchema=new mongoose.Schema({
    email:{
        type:String,
        required:true,
        unqiue:true
    },
    password:{
        type:String,
        required:true
    },
    username:{
        type:String,
        required:true
    }
});

const user=mongoose.model('users',userSchema);

module.exports=user;
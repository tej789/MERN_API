import bcrypt from 'bcrypt'; 
import jwt from 'jsonwebtoken';
import {User} from '../Models/users.js';
import { generateCookie } from '../utils/feature.js';

export const userRegister =  async(req, res) => {

    const {name, email, password} = req.body;

let user = await User.findOne({email});
if(user){
    return res.json({
        success: false,
        message: "User already exists"
    }) 
}     
const hashedPassword = await bcrypt.hash(password, 10);
user = await User.create({
    name, email, password: hashedPassword   
})
generateCookie(user,res,201,"User Registered Successfully");

}


export const userLogin = async(req, res) => {
    const { email, password } = req.body;

    let user = await User.findOne({ email });
    if(!user){
        return res.json({
            success: false,
            message: "User does not exist"
        }) 
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) {
        return res.json({      
            success: false,
            message: "Email or Password is incorrect"
        }) 
    }
  generateCookie(user,res,201,`Welcome ${user.name}`);
}

export const userLogout = (req, res) => {
    res.status(200).cookie("token", "", {
        expires: new Date(Date.now()),
        httpOnly: true,
    }).json({
        success: true,
        message: "User Logged Out Successfully", 
    })
}
        
export const getMyProfile = (req,res)=>{
res.status(200).json({
    success:true,
    user:req.user,
})
}

export const getUserById = async (req, res) => {
   const Id = req.params.id;
       const user = await User.findById(Id);
   
       if (!user) {
           return res.status(404).json({
               success: false,
               message: "User not found"
           });
       }
   
       res.json({
           success: true,
           message: "This is user",
           user
       });
}
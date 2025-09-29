import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import userRouter from './routes/user.js';
import blogRouter from './routes/blog.js';
import {config} from 'dotenv';
import cors from 'cors';


const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: [process.env.FRONTEND_URL],
    methods: ["GET","POST","PUT","DELETE"],
    credentials: true
}))

config({path: './data/config.env'})

mongoose.connect(process.env.MONGO_URL,{dbName:"MERN"}).then(() =>console.log("MongoDB is Connected"))


// app.get('/', (req, res) => {
//     res.json({
//         success: true,
//         message: "We Are in Home Route"
//     })
// })  

// user routes
app.use('/api/users/',userRouter);   // entry point for user routes

//blog routes
app.use('/api/blogs/',blogRouter);   // entry point for blog routes


// app.post('/api/users/register', async(req, res) => {

//     const {name, email, password} = req.body;
// // const user = await User.create({
// //    name, email, password
// // });


// //     res.json({
// //         success: true,
// //         message: "API is working"
// //     })

// let user = await User.findOne({email});
// if(user){
//     return res.json({
//         success: false,
//         message: "User already exists"
//     }) 
// }     
// const hashedPassword = await bcrypt.hash(password, 10);
// user = await User.create({
//     name, email, password: hashedPassword   
// })

// const token = jwt.sign({_id:user._id},'^%&%$&&&')
// console.log(token);

// res.status(201).cookie("token",token,{
//     httpOnly: true,
//     maxAge: 10*60*1000,
// }).json({
//     success: true,
//     message: "User Registered Successfully",
//     user
// })
// })

// app.post('/api/users/login', async(req, res) => {

//     const {email, password} = req.body;
// // const user = await User.create({
// //    name, email, password
// // });


// //     res.json({
// //         success: true,
// //         message: "API is working"
// //     })

// let user = await User.findOne({email});
// if(!user){
//     return res.json({
//         success: false,
//         message: "User does not exists"
//     }) 
// }
// const isMatch = await bcrypt.compare(password, user.password);
// if(!isMatch) {
//     return res.json({      
//         success: false,
//         message: "Email or Password is incorrect"
//     }) 
// }
          
// const token = jwt.sign({_id:user._id},'^%&%$&&&')
// console.log(token);

// res.status(201).cookie("token",token,{
//     httpOnly: true,
//     maxAge: 10*60*1000,
// }).json({
//     success: true,
//     message: "User Login Successfully",
//     user
// })
// })



app.listen(process.env.PORT, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT}`);
})
import{ User } from '../Models/users.js';
import jwt from 'jsonwebtoken';
export const isAuthenticated =async(req, res,next) => {
    const {token}= req.cookies;  
    console.log(token); 

    if(!token){
        return res.json({
            success: false,
            message: "Login First to access this resource"
        })
    }

    const decoded = jwt.verify(token,process.env.JWT_SECRET);
    req.user = await User.findById(decoded._id);
    // console.log(req.user);
    // res.json({
    //     hello:'hello',
    //     user: req.user,
    // })
    next();
}
import express from 'express';
import { userRegister } from '../controllers/user.js';         
import { userLogin } from '../controllers/user.js';     
import { userLogout } from '../controllers/user.js';   
import { getMyProfile } from '../controllers/user.js';                         
import { isAuthenticated } from '../middlewares/auth.js';
import { getUserById } from '../controllers/user.js';

const router = express.Router();

router.get('/', (req, res) => {
    res.json({
        success: true,
        message: "We Are in Home Route"
    })
})  


router.post('/register', userRegister);


router.post('/login',userLogin );


router.get('/logout',userLogout );

router.get('/myprofile',isAuthenticated,getMyProfile);

router.get('/:id',getUserById );

export default router;

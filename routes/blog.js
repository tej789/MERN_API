import express from 'express';
import { isAuthenticated } from '../middlewares/auth.js';
import { createBlog } from '../controllers/blog.js';
import { myBlog } from '../controllers/blog.js';
import { updateBlog } from '../controllers/blog.js';
import { deleteBlog } from '../controllers/blog.js';
import { getAllBlogs } from '../controllers/blog.js';
import { getBlogById } from '../controllers/blog.js';

const router = express.Router();

router.post('/new',isAuthenticated,createBlog);
router.get('/myblogs',isAuthenticated,myBlog);
router.put('/:id',isAuthenticated,updateBlog);
router.delete('/:id',isAuthenticated,deleteBlog);
router.get('/allblogs',getAllBlogs);
router.get('/blog/:id',isAuthenticated,getBlogById);


export default router;


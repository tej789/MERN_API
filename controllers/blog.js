import { Blog } from '../Models/blogs.js';

export const createBlog = async (req, res) => {
    const { title, description, imageUrl } = req.body;

    const blog = await Blog.create({
        title,
        description,
        imageUrl,
        user: req.user
    });

    res.status(201).json({
        success: true,
        message: "Blog created successfully",
        blog
    });
};

export const myBlog = async (req, res) => {
    const userId = req.user._id;
    const blogs = await Blog.find({ user: userId }).populate("user", "name email");
    res.status(200).json({
        success: true,
        blogs
    });
};

export const updateBlog = async (req, res) => {
    const { title, description, imageUrl } = req.body;
    const Id = req.params.id;

    const blog = await Blog.findById(Id);

    if (!blog) {
        return res.status(404).json({
            success: false,
            message: "Blog not found"
        });
    }

    blog.title = title;
    blog.description = description;
    blog.imageUrl = imageUrl;
    await blog.save();

    res.status(200).json({
        success: true,
        message: "Blog updated successfully",
        blog
    });
};   

export const deleteBlog = async (req, res) => {
    const Id = req.params.id;
    const blog = await Blog.findById(Id);

    if (!blog) {
        return res.status(404).json({
            success: false,
            message: "Blog not found"
        });
    }

    await blog.deleteOne();
    res.status(200).json({
        success: true,
        message: "Blog deleted successfully"
    });
};

export const getAllBlogs = async (req, res) => {
 
    const blogs = await Blog.find();

    if (!blogs) {
        return res.status(404).json({
            success: false,
            message: "There is no blog"
        });
    }

    res.json({
        success: true,
        message: "All blogs",
        blogs
    });
}

export const getBlogById = async (req, res) => {
    const Id = req.params.id;
    const blog = await Blog.findById(Id);

    if (!blog) {
        return res.status(404).json({
            success: false,
            message: "Blog not found"
        });
    }

    res.json({
        success: true,
        message: "Your Blog",
        blog
    });
}
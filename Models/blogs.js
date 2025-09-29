import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Blog title is required"], // ✅ better error message
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Blog description is required"],
      trim: true,
    },
    imageUrl: {
      type: String,
      required: [true, "Image URL is required"],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // ✅ reference User model
      required: true,
    },
  },
  { timestamps: true } // ✅ auto adds createdAt & updatedAt
);

export const Blog = mongoose.model("Blog", blogSchema);

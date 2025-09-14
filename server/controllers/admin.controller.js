import jwt from "jsonwebtoken";
import Comment from "../models/comment.model.js";
import Blog from "../models/Blog.model.js";
export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email !== process.env.ADMIN_EMAIL ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid Credentials" });
    }

    const token = jwt.sign({ email }, process.env.JWT_SECRET);

    return res.status(200).json({ success: true, token });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllBlogsAdmin = async (req, res) => {
  try {
    const blogs = await Blog.find({}).sort({ createdAt: -1 }); //find all documents in the blogs collection (since the filter {} is empty).
    res.status(200).json({ success: true, blogs });
  } catch (error) {
    console.error("getAllBlogsAdmin error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllComments = async (req, res) => {
  try {
    const comments = await Comment.find({})
      .populate("blog")
      .sort({ createdAt: -1 });
    //-1 fetches newes first
    //1 fetches the old first
    // .populate("blog") tells Mongoose:
    //       “Go to the blog collection, find the document with this ObjectId, and replace it with the full blog object.”
    res.status(200).json({ success: true, comments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getDashboard = async (req, res) => {
  try {
    const recentBlogs = await Blog.find({}).sort({ createdAt: -1 }).limit(5); //Limits to 5 latest blogs.
    const blogs = await Blog.countDocuments(); // Counts the total number of blogs in the database.
    const comments = await Comment.countDocuments(); //Counts the total number of comments.
    const drafts = await Blog.countDocuments({ isPublished: false });
    const dashboardData = {
      blogs,
      comments,
      drafts,
      recentBlogs,
    };
    res.status(200).json({ success: true, dashboardData });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Delete Comment
export const deleteCommentById = async (req, res) => {
  try {
    const { id } = req.body; // <-- read from body
    if (!id)
      return res
        .status(400)
        .json({ success: false, message: "Comment ID required" });

    await Comment.findByIdAndDelete(id);

    res.json({ success: true, message: "Comment deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Approve Comment
export const approveCommentById = async (req, res) => {
  try {
    const { id } = req.body; // <-- read from body
    if (!id)
      return res
        .status(400)
        .json({ success: false, message: "Comment ID required" });

    await Comment.findByIdAndUpdate(id, { isApproved: true });

    res.json({ success: true, message: "Comment approved successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

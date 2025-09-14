import mongoose from "mongoose";
const commentSchema = new mongoose.Schema(
  {
    blog: {
      // This tells Mongoose that the value of blog will be an
      // ObjectId (the unique identifier automatically created by MongoDB for each document).
      type: mongoose.Schema.Types.ObjectId,
      ref: "blog", //This sets up a reference to another collection.
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);
const Comment = mongoose.model("comment", commentSchema);

export default Comment;

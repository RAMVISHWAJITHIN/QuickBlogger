import express from "express";
import {
  adminLogin,
  approveCommentById,
  deleteCommentById,
  getAllBlogsAdmin,
  getAllComments,
  getDashboard,
} from "../controllers/admin.controller.js";
import auth from "../middleware/auth.js";
const adminRouter = express.Router();
adminRouter.post("/login", adminLogin);
adminRouter.get("/comments", auth, getAllComments);
adminRouter.get("/blogs", auth, getAllBlogsAdmin);
adminRouter.post("/delete-comment", auth, deleteCommentById); // cross check difference between post and delete
adminRouter.post("/approve-comment", auth, approveCommentById);
adminRouter.get("/dashboard", auth, getDashboard);

export default adminRouter;
// import express from "express";
// import {
//   adminLogin,
//   approveCommentById,
//   deleteCommentById,
//   getAllBlogsAdmin,
//   getAllComments,
//   getDashboard,
// } from "../controllers/admin.controller.js";
// import auth from "../middleware/auth.js";
// import { authorizeRoles } from "../middleware/authorizeRoles.js";

// const adminRouter = express.Router();

// // Public route
// adminRouter.post("/login", adminLogin);

// // Protected routes (only admin)
// adminRouter.use(auth, authorizeRoles("admin"));

// // Dashboard
// adminRouter.get("/dashboard", getDashboard);

// // Blogs
// adminRouter.get("/blogs", getAllBlogsAdmin);

// // Comments
// adminRouter.get("/comments", getAllComments);
// adminRouter.post("/approve-comment", approveCommentById);
// adminRouter.post("/delete-comment", deleteCommentById);

// export default adminRouter;

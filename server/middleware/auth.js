// import jwt from "jsonwebtoken";

// const auth = (req, res, next) => {
//   const token = req.headers.authorization;

//   try {
//     jwt.verify(token, process.env.JWT_SECRET, { expiresIn: "1h" });
//     next();
//   } catch (error) {
//     res.json({ success: false, message: "Invalid token" });
//   }
// };
// export default auth;
import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ success: false, message: "Invalid token" });
    }

    const token = authHeader.split(" ")[1]; // get raw token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded; // optional: attach admin info
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: "Invalid token" });
  }
};

export default auth;

// import jwt from "jsonwebtoken";

// const auth = (req, res, next) => {
//   try {
//     const authHeader = req.headers.authorization;

//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//       return res.status(401).json({ success: false, message: "Invalid token" });
//     }

//     const token = authHeader.split(" ")[1]; // extract token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     req.user = decoded; // decoded should contain { email, role }
//     next();
//   } catch (error) {
//     res.status(401).json({ success: false, message: "Invalid token" });
//   }
// };

// export default auth;

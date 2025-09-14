import multer from "multer";

const upload = multer({ storage: multer.diskStorage({}) }); // Defines how and where files should be stored on disk.
export default upload;

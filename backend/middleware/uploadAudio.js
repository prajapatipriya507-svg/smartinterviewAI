import multer from "multer";
import path from "path";

// Set up storage engine for multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/"); // Directory to save uploaded files
    },
    filename: (req, file, cb) => {
        const uniqueName = 
    Date.now() + "-" + Math.round(Math.random() * 1e9);
   cb(null, uniqueName + path.extname(file.originalname));
    },
});
// File filter to allow only audio files
  const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("audio/")) {
    cb(null, true);
  } else {
    cb(new Error("Only audio files allowed"), false);
  }
};

// Initialize multer with storage engine and file filter
export const uploadAudio = multer({
    storage,
    fileFilter,
})

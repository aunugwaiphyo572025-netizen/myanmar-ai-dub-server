
const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const safeName =
      Date.now() + "-" +
      path.basename(file.originalname).replace(/[^a-zA-Z0-9._-]/g, "_");
    cb(null, safeName);
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 500 * 1024 * 1024 }
});

app.get("/", (req, res) => {
  res.send("Myanmar AI Dub Studio API is running");
});

app.post("/api/upload", upload.single("video"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "Video file is required" });
  }

  res.json({
    success: true,
    message: "Video uploaded successfully",
    filename: req.file.filename
  });
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

import express from "express";
import Book from "../models/Book.js";

const router = express.Router();

// Middleware لتسجيل كل POST
const logPost = (req, res, next) => {
  if(req.method === "POST") {
    console.log(`[${new Date().toISOString()}] User ${req.session.userId} created data`);
  }
  next();
};

// Create Book
router.post("/", logPost, async (req, res) => {
  if(!req.session.userId) return res.status(401).json({ message: "Unauthorized" });
  try {
    const book = await Book.create({ ...req.body, user: req.session.userId });
    res.status(201).json(book);
  } catch(err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Get all books of the user
router.get("/", async (req, res) => {
  if(!req.session.userId) return res.status(401).json({ message: "Unauthorized" });
  try {
    const books = await Book.find({ user: req.session.userId });
    res.status(200).json(books);
  } catch(err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Update book
router.put("/:id", async (req, res) => {
  if(!req.session.userId) return res.status(401).json({ message: "Unauthorized" });
  try {
    const book = await Book.findOneAndUpdate(
      { _id: req.params.id, user: req.session.userId },
      req.body,
      { new: true }
    );
    if(!book) return res.status(403).json({ message: "Not allowed" });
    res.status(200).json(book);
  } catch(err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Delete book
router.delete("/:id", async (req, res) => {
  if(!req.session.userId) return res.status(401).json({ message: "Unauthorized" });
  try {
    const book = await Book.findOneAndDelete({ _id: req.params.id, user: req.session.userId });
    if(!book) return res.status(403).json({ message: "Not allowed" });
    res.status(200).json({ message: "Deleted successfully" });
  } catch(err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;

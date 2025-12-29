import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: String,
  genre: String,
  year: Number,
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" } // صاحب الكتاب
}, { timestamps: true });

export default mongoose.model("Book", bookSchema);

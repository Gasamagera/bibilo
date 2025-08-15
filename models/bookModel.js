const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "A book must have a title"],
  },
  author: {
    type: String,
    required: [true, "A book must have an author"],
  },
  summary: {
    type: String,
    required: [true, "A book must have a summary"],
  },
  category: {
    type: String,
    enum: ["Faith", "Marriage", "Youth", "Leadership", "Family", "Bible Study"],
    required: [true, "A book must belong to a category"],
  },
  coverImage: {
    type: String,
    default: "default-cover.jpg",
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "A book must have an uploader"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Book = mongoose.model("Book", bookSchema);
module.exports = Book;

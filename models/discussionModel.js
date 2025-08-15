const mongoose = require("mongoose");

const discussionSchema = new mongoose.Schema({
  book: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book",
    required: [true, "A discussion must be linked to a book"],
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "A discussion must have a user"],
  },
  comment: {
    type: String,
    required: [true, "Comment cannot be empty"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Discussion = mongoose.model("Discussion", discussionSchema);

module.exports = Discussion;

const Discussion = require("../models/discussionModel");

exports.createDiscussion = async (req, res) => {
  try {
    req.user = { _id: "68878213f3fb7008db086fdc" };

    const discussion = await Discussion.create({
      book: req.body.book,
      user: req.user._id,
      comment: req.body.comment,
    });

    res.status(201).json({
      status: "success",
      data: {
        discussion,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.getAllDiscussions = async (req, res) => {
  try {
    const discussions = await Discussion.find()
      .populate("book", "title author")
      .populate("user", "name email");

    res.status(200).json({
      status: "success",
      results: discussions.length,
      data: {
        discussions,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.getDiscussion = async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id)
      .populate("book", "title author")
      .populate("user", "name email");

    if (!discussion) {
      return res.status(404).json({
        status: "fail",
        message: "No discussion found with that ID",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        discussion,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.updateDiscussion = async (req, res) => {
  try {
    const discussion = await Discussion.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true, // return the updated doc
        runValidators: true, // ensure validation rules are applied
      }
    )
      .populate("book", "title author")
      .populate("user", "name email");

    if (!discussion) {
      return res.status(404).json({
        status: "fail",
        message: "No discussion found with that ID",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        discussion,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.deleteDiscussion = async (req, res) => {
  try {
    const discussion = await Discussion.findByIdAndDelete(req.params.id);

    if (!discussion) {
      return res.status(404).json({
        status: "fail",
        message: "No discussion found with that ID",
      });
    }

    res.status(204).json({
      status: "success",
      data: null, // no content
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

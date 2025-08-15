const multer = require("multer");
const sharp = require("sharp");

const Book = require("../models/bookModel");

exports.createBook = async (req, res) => {
  try {
    // Simulate the logged-in admin user

    const book = await Book.create({
      ...req.body,
      uploadedBy: req.user._id,
    });

    res.status(201).json({
      status: "success",
      data: {
        book,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};
exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();

    res.status(200).json({
      status: "success",
      results: books.length,
      data: {
        books,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        status: "fail",
        message: "No book found with that ID",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        book,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // return updated book
      runValidators: true, // validate updated data
    });

    if (!book) {
      return res.status(404).json({
        status: "fail",
        message: "No book found with that ID",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        book,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        status: "fail",
        message: "No book found with that ID",
      });
    }

    res.status(204).json({
      status: "success",
      data: null,
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

// 1) Multer storage in memory
const multerStorage = multer.memoryStorage();

// 2) Multer filter (only images)
const multerFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) {
    cb(null, true);
  } else {
    cb(new Error("Not an image! Please upload only images."), false);
  }
};

// 3) Create the upload middleware
const upload = multer({
  storage: multerStorage,
  fileFilter: multerFilter,
});

// Middleware to handle single file upload with field name 'coverImage'
exports.uploadBookCover = upload.single("coverImage");

// 4) Resize image and save to disk
exports.resizeBookCover = async (req, res, next) => {
  try {
    if (!req.file) return next();

    req.file.filename = `book-${Date.now()}.jpeg`;

    await sharp(req.file.buffer)
      .resize(800, 1000) // Adjust size to book cover dimensions
      .toFormat("jpeg")
      .jpeg({ quality: 90 })
      .toFile(`public/img/books/${req.file.filename}`);

    // Attach the filename to req.body so it can be saved in MongoDB
    req.body.coverImage = req.file.filename;

    next();
  } catch (err) {
    next(err);
  }
};

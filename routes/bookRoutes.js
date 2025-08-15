const express = require("express");
const bookController = require("../controllers/bookController");
const authController = require("../controllers/authController");

const router = express.Router();

// We'll add protect + restrictTo later
router.route("/").get(bookController.getAllBooks);
router.route("/:id").get(bookController.getBookById);

// Protected & admin-only for create/update/delete

router.use(authController.protect);

router
  .route("/")
  .post(
    authController.restrictTo("admin"),
    bookController.uploadBookCover,
    bookController.resizeBookCover,
    bookController.createBook
  );

router
  .route("/:id")
  .patch(authController.restrictTo("admin"), bookController.updateBook)
  .delete(authController.restrictTo("admin"), bookController.deleteBook);

module.exports = router;

const express = require("express");
const userController = require("../controllers/userController");
const authController = require("../controllers/authController");
const router = express.Router();

router.post("/signup", authController.signup);
router.post("/login", authController.login);

router.use(authController.protect);

// Upload profile photo and update profile
router.patch(
  "/updateMe",
  userController.uploadUserPhoto, // Upload the photo
  userController.resizeUserPhoto, // Resize and save
  userController.updateMe // Update user document in DB
);

router
  .route("/")
  .get(userController.getAllUsers)
  .post(userController.createUser);

router
  .route("/:id")
  .get(userController.getUserById)
  .patch(userController.updateUser)
  .delete(userController.deleteUser);

module.exports = router;

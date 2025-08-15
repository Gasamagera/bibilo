const express = require("express");
const discussionController = require("../controllers/discussionController");
const authController = require("../controllers/authController");
const router = express.Router();

router.use(authController.protect);

router.route("/").get(discussionController.getAllDiscussions);
router.route("/:id").get(discussionController.getDiscussion);

router.route("/").post(discussionController.createDiscussion);

router
  .route("/:id")
  .patch(discussionController.updateDiscussion)
  .delete(discussionController.deleteDiscussion);

module.exports = router;

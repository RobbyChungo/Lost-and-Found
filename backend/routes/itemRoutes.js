const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const upload = require("../config/multer");

const {
  createItem,
  getItems,
  deleteItem,
} = require("../controllers/itemController");

// CREATE ITEM
router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  createItem
);

// GET ITEMS
router.get("/", getItems);

// DELETE ITEM
router.delete("/:id", deleteItem);

module.exports = router;
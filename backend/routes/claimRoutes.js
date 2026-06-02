const express = require("express");

const router = express.Router();

const upload = require("../config/multer");

const {
  createClaim,
  getClaimsByItem
} = require("../controllers/claimController");

router.post(
  "/",
  upload.single("proof_image"),
  createClaim
);
router.get(
  "/:itemId",
  getClaimsByItem
);
router.get(
  "/item/:itemId",
  getClaimsByItem
);


module.exports = router;
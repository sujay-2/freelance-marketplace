const express = require("express");
const router = express.Router();
const {
  applyJob,
  acceptApplication,
  myApplications,
} = require("../controllers/applicationController");
const { verifyToken, isAdmin } = require("../middleware/auth");

router.post("/job/:id", verifyToken, applyJob);
router.put("/:id/accept", verifyToken, isAdmin, acceptApplication);
router.get("/my", verifyToken, myApplications);

module.exports = router;

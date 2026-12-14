const express = require("express");
const router = express.Router();
const {
  createJob,
  getJobs,
  getJobById,
  getMyJobs,
  updateJob,
  deleteJob,
} = require("../controllers/jobController");
const { verifyToken, isAdmin } = require("../middleware/auth");

router.get("/", getJobs);
router.get("/my", verifyToken, isAdmin, getMyJobs);
router.get("/:id", getJobById);
router.post("/", verifyToken, isAdmin, createJob);
router.put("/:id", verifyToken, isAdmin, updateJob);
router.delete("/:id", verifyToken, isAdmin, deleteJob);

module.exports = router;

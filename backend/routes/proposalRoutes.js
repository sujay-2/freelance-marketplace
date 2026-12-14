const express = require("express");
const router = express.Router();
const { acceptProposal } = require("../controllers/proposalController");

router.put("/:id/accept", acceptProposal);

module.exports = router;

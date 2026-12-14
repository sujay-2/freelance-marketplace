const Proposal = require("../models/Proposal");
const Job = require("../models/Job");

exports.submitProposal = async (req, res) => {
  try {
    const { freelancerWallet, bidAmount, message } = req.body;
    if (!freelancerWallet || !bidAmount) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.status !== "open") {
      return res.status(400).json({ message: "Job is no longer open" });
    }
    const proposal = await Proposal.create({
      jobId: job._id,
      freelancerWallet,
      bidAmount,
      message: message || "",
    });
    res.status(201).json(proposal);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.acceptProposal = async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id);
    if (!proposal)
      return res.status(404).json({ message: "Proposal not found" });

    proposal.status = "accepted";
    await proposal.save();

    await Proposal.updateMany(
      { jobId: proposal.jobId, _id: { $ne: proposal._id } },
      { status: "rejected" },
    );

    await Job.findByIdAndUpdate(proposal.jobId, { status: "in_progress" });

    res.json({ message: "Proposal accepted", proposal });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

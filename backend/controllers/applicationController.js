const Application = require("../models/Application");
const Job = require("../models/Job");

exports.applyJob = async (req, res) => {
  try {
    const { message } = req.body;
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.status !== "open")
      return res.status(400).json({ message: "Job closed" });

    const existing = await Application.findOne({
      jobId: job._id,
      userId: req.user.id,
    });
    if (existing) return res.status(400).json({ message: "Already applied" });

    const app = await Application.create({
      jobId: job._id,
      userId: req.user.id,
      message: message || "",
    });
    res.status(201).json(app);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.acceptApplication = async (req, res) => {
  try {
    const app = await Application.findById(req.params.id);
    if (!app) return res.status(404).json({ message: "Application not found" });

    app.status = "accepted";
    await app.save();
    await Job.findByIdAndUpdate(app.jobId, { status: "closed" });
    res.json({ message: "Application accepted", app });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.myApplications = async (req, res) => {
  try {
    const apps = await Application.find({ userId: req.user.id })
      .populate("jobId", "title budget status")
      .sort({ createdAt: -1 });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

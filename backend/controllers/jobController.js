const Job = require("../models/Job");
const Application = require("../models/Application");

exports.createJob = async (req, res) => {
  try {
    const { title, description, budget, deadline, skills } = req.body;
    if (!title || !description || !budget || !deadline)
      return res.status(400).json({ message: "Missing fields" });

    const job = await Job.create({
      title,
      description,
      budget,
      deadline,
      skills: skills || [],
      postedBy: req.user.id,
    });
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: "open" }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    const applications = await Application.find({ jobId: job._id }).populate(
      "userId",
      "name email",
    );
    res.json({ job, applications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user.id }).sort({
      createdAt: -1,
    });
    const jobIds = jobs.map((j) => j._id);
    const applications = await Application.find({ jobId: { $in: jobIds } })
      .populate("userId", "name email")
      .populate("jobId", "title");
    res.json({ jobs, applications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.postedBy.toString() !== req.user.id)
      return res.status(403).json({ message: "Not your job" });

    const { title, description, budget, deadline, skills } = req.body;
    if (title) job.title = title;
    if (description) job.description = description;
    if (budget) job.budget = budget;
    if (deadline) job.deadline = deadline;
    if (skills) job.skills = skills;

    await job.save();
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.postedBy.toString() !== req.user.id)
      return res.status(403).json({ message: "Not your job" });

    await Application.deleteMany({ jobId: job._id });
    await job.deleteOne();
    res.json({ message: "Job deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

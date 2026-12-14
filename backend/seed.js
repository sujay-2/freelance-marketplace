const mongoose = require("mongoose");
require("dotenv").config();
const Job = require("./models/Job");
const User = require("./models/User");

const jobs = [
  {
    title: "React Landing Page for SaaS Startup",
    description:
      "We need a modern, responsive landing page built with React and Tailwind CSS. Must include hero section, features grid, pricing table, testimonials, and contact form. Design should be clean and professional. Figma design will be provided.",
    budget: 15000,
    deadline: "2026-12-25",
    skills: ["react", "tailwind", "javascript"],
  },
  {
    title: "MERN Stack E-commerce Backend",
    description:
      "Build REST APIs for an e-commerce platform using Node.js, Express, and MongoDB. Features: user auth (JWT), product CRUD, cart, orders, and payment integration (Razorpay). Must write clean, documented code with Postman collection.",
    budget: 25000,
    deadline: "2027-01-15",
    skills: ["node", "express", "mongodb", "jwt"],
  },
  {
    title: "Mobile App UI Design in Figma",
    description:
      "Design a fitness tracking mobile app UI in Figma. Need 12-15 screens including onboarding, dashboard, workout tracker, profile, and settings. Modern, minimal aesthetic with dark mode support. Must provide clickable prototype.",
    budget: 8000,
    deadline: "2026-12-30",
    skills: ["figma", "ui-design", "mobile"],
  },
  {
    title: "Python Data Scraper for E-commerce Prices",
    description:
      "Build a Python scraper that tracks prices from 3 e-commerce sites daily. Store results in MongoDB. Include scheduling (cron), error handling, and a simple dashboard to view price history. Must handle rate limiting and anti-bot measures.",
    budget: 12000,
    deadline: "2027-01-10",
    skills: ["python", "scrapy", "mongodb", "cron"],
  },
  {
    title: "WordPress Blog Speed Optimization",
    description:
      "Optimize an existing WordPress blog for speed. Current PageSpeed score is 45, target 90+. Tasks: image compression, caching setup, CDN integration, minify CSS/JS, and database cleanup. Must provide before/after report.",
    budget: 5000,
    deadline: "2026-12-20",
    skills: ["wordpress", "performance", "cdn"],
  },
  {
    title: "Logo & Brand Identity for Coffee Shop",
    description:
      "Create a complete brand identity for a specialty coffee shop: logo, color palette, typography, business card, and social media templates. Deliverables in AI, PNG, and SVG formats. Need 3 initial concepts and 2 revision rounds.",
    budget: 7000,
    deadline: "2026-12-28",
    skills: ["logo-design", "branding", "illustrator"],
  },
  {
    title: "Flutter App for Food Delivery",
    description:
      "Develop a cross-platform food delivery app in Flutter. Features: restaurant listing, menu, cart, order tracking, and Razorpay payment. Backend API will be provided. Need clean architecture and state management (Provider/Riverpod).",
    budget: 30000,
    deadline: "2027-02-01",
    skills: ["flutter", "dart", "firebase"],
  },
  {
    title: "SEO Content Writing — 20 Blog Posts",
    description:
      "Write 20 SEO-optimized blog posts (1000-1200 words each) on tech topics: AI, web development, and cybersecurity. Must include keyword research, meta descriptions, and internal linking suggestions. Plagiarism-free content only.",
    budget: 10000,
    deadline: "2027-01-20",
    skills: ["content-writing", "seo", "research"],
  },
  {
    title: "YouTube Video Editing — 10 Videos",
    description:
      "Edit 10 YouTube videos (8-12 minutes each) for a tech channel. Need: cuts, transitions, color grading, background music, subtitles, and thumbnail design. Raw footage will be provided via Google Drive. Turnaround: 3 days per video.",
    budget: 18000,
    deadline: "2027-01-25",
    skills: ["video-editing", "premiere-pro", "after-effects"],
  },
  {
    title: "Website Security Audit & Penetration Testing",
    description:
      "Perform a complete security audit of a web application (React + Node.js). Tasks: vulnerability scanning, OWASP Top 10 testing, SQL injection checks, XSS testing, and auth flow review. Deliver a detailed report with severity ratings and remediation steps.",
    budget: 20000,
    deadline: "2027-01-30",
    skills: ["security", "penetration-testing", "owasp"],
  },
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    const admin = await User.findOne({ role: "admin" });
    if (!admin) {
      console.log(
        "No admin user found. Pehle frontend se admin (Client) signup karo.",
      );
      process.exit(1);
    }

    console.log("Admin found:", admin.email);

    await Job.deleteMany({});
    console.log("Purani jobs delete ho gayi");

    const inserted = await Job.insertMany(
      jobs.map((j) => ({ ...j, postedBy: admin._id })),
    );
    console.log(`${inserted.length} jobs insert ho gayi`);
    process.exit(0);
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
})();

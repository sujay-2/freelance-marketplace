import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createJob } from "../api";

export default function PostJob({ user }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    budget: "",
    deadline: "",
    skills: "",
  });

  if (!user || user.role !== "admin")
    return (
      <div className="max-w-md p-6 mx-auto mt-20 text-center border border-red-200 bg-red-50 rounded-xl">
        <p className="font-medium text-red-700">
          Only clients (admin) can post jobs.
        </p>
      </div>
    );

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createJob({
        ...form,
        budget: Number(form.budget),
        skills: form.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="max-w-2xl px-6 py-10 mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Post a new job</h1>
        <p className="mt-1 text-gray-500">
          Describe your project and find the right freelancer.
        </p>
      </div>
      <div className="p-8 bg-white border border-gray-200 shadow-sm rounded-2xl">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Job title
            </label>
            <input
              placeholder="e.g. React landing page for SaaS"
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              placeholder="Describe the work, deliverables, and requirements..."
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              required
              rows={5}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Budget (₹)
              </label>
              <input
                type="number"
                placeholder="5000"
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Deadline
              </label>
              <input
                type="date"
                onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Skills (comma separated)
            </label>
            <input
              placeholder="react, tailwind, node"
              onChange={(e) => setForm({ ...form, skills: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button className="py-3 mt-2 font-medium text-white transition bg-indigo-600 rounded-lg hover:bg-indigo-700">
            Publish job
          </button>
        </form>
      </div>
    </div>
  );
}

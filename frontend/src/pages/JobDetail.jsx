import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getJobById, applyJob, acceptApplication, deleteJob } from "../api";

export default function JobDetail({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [msg, setMsg] = useState("");

  const load = () =>
    getJobById(id)
      .then((res) => setData(res.data))
      .catch(console.log);

  useEffect(() => {
    load();
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    try {
      await applyJob(id, { message: msg });
      setMsg("");
      alert("Applied successfully");
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  const handleAccept = async (appId) => {
    try {
      await acceptApplication(appId);
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this job?")) return;
    try {
      await deleteJob(id);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  if (!data) return <p className="p-10 text-gray-500">Loading...</p>;
  const { job, applications } = data;

  return (
    <div className="max-w-4xl px-6 py-10 mx-auto">
      <Link to="/" className="text-sm text-indigo-600 hover:underline">
        ← Back to jobs
      </Link>

      <div className="p-8 mt-4 bg-white border border-gray-200 shadow-sm rounded-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
            <p className="mt-1 text-sm text-gray-500">
              Posted {new Date(job.createdAt).toLocaleDateString()}
            </p>
          </div>
          <span className="px-3 py-1 text-sm font-medium text-green-700 rounded-full bg-green-50">
            {job.status}
          </span>
        </div>

        <p className="mt-6 leading-relaxed text-gray-700">{job.description}</p>

        <div className="flex flex-wrap gap-2 mt-4">
          {job.skills?.map((s, i) => (
            <span
              key={i}
              className="px-3 py-1 text-xs text-indigo-700 rounded-full bg-indigo-50"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 pt-6 mt-6 border-t border-gray-100">
          <div>
            <p className="text-xs tracking-wide text-gray-500 uppercase">
              Budget
            </p>
            <p className="text-xl font-bold text-gray-900">₹{job.budget}</p>
          </div>
          <div>
            <p className="text-xs tracking-wide text-gray-500 uppercase">
              Deadline
            </p>
            <p className="text-xl font-bold text-gray-900">{job.deadline}</p>
          </div>
        </div>
      </div>

      {user?.role === "admin" && (
        <div className="flex gap-2 mt-4">
          <Link
            to={`/edit/${job._id}`}
            className="px-4 py-2 text-sm font-medium text-gray-800 bg-gray-100 rounded-lg hover:bg-gray-200"
          >
            Edit job
          </Link>
          <button
            onClick={handleDelete}
            className="px-4 py-2 text-sm font-medium text-red-700 rounded-lg bg-red-50 hover:bg-red-100"
          >
            Delete job
          </button>
        </div>
      )}

      {user?.role === "user" && job.status === "open" && (
        <div className="p-8 mt-6 bg-white border border-gray-200 shadow-sm rounded-2xl">
          <h3 className="mb-3 text-lg font-semibold text-gray-900">
            Apply for this job
          </h3>
          <form onSubmit={handleApply} className="flex flex-col gap-3">
            <textarea
              placeholder="Why are you a good fit? Share your experience..."
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              rows={4}
            />
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg font-medium transition self-start px-6">
              Submit application
            </button>
          </form>
        </div>
      )}

      {user?.role === "admin" && (
        <div className="p-8 mt-6 bg-white border border-gray-200 shadow-sm rounded-2xl">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">
            Applications{" "}
            <span className="font-normal text-gray-400">
              ({applications.length})
            </span>
          </h3>
          {applications.length === 0 && (
            <p className="text-sm text-gray-500">No applications yet.</p>
          )}
          <div className="flex flex-col gap-3">
            {applications.map((a) => (
              <div
                key={a._id}
                className="p-4 border border-gray-200 rounded-xl"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex items-center justify-center text-sm font-bold text-indigo-700 bg-indigo-100 rounded-full w-9 h-9">
                    {a.userId?.name?.[0]?.toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {a.userId?.name}
                    </p>
                    <p className="text-xs text-gray-500">{a.userId?.email}</p>
                  </div>
                </div>
                <p className="mb-3 text-sm text-gray-700">{a.message}</p>
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-medium ${
                      a.status === "accepted"
                        ? "bg-green-50 text-green-700"
                        : a.status === "rejected"
                          ? "bg-red-50 text-red-700"
                          : "bg-yellow-50 text-yellow-700"
                    }`}
                  >
                    {a.status}
                  </span>
                  {a.status === "pending" && job.status === "open" && (
                    <button
                      onClick={() => handleAccept(a._id)}
                      className="text-sm bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded-lg font-medium transition"
                    >
                      Accept
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyJobs, myApplications } from "../api";

export default function Dashboard({ user }) {
  const [data, setData] = useState({ jobs: [], applications: [] });
  const [apps, setApps] = useState([]);

  useEffect(() => {
    if (!user) return;
    if (user.role === "admin") {
      getMyJobs()
        .then((res) => setData(res.data))
        .catch(console.log);
    } else {
      myApplications()
        .then((res) => setApps(res.data))
        .catch(console.log);
    }
  }, [user]);

  if (!user)
    return (
      <div className="max-w-md p-8 mx-auto mt-20 text-center bg-white border border-gray-200 rounded-xl">
        <p className="text-gray-600">Please login to view your dashboard.</p>
        <Link
          to="/login"
          className="inline-block mt-3 font-medium text-indigo-600 hover:underline"
        >
          Login
        </Link>
      </div>
    );

  if (user.role === "admin") {
    return (
      <div className="max-w-5xl px-6 py-10 mx-auto">
        <h1 className="mb-1 text-3xl font-bold text-gray-900">
          Client Dashboard
        </h1>
        <p className="mb-8 text-gray-500">
          Manage your posted jobs and applications.
        </p>

        <div className="grid grid-cols-1 gap-4 mb-8 md:grid-cols-2">
          <div className="p-5 bg-white border border-gray-200 rounded-xl">
            <p className="text-sm text-gray-500">Posted jobs</p>
            <p className="text-3xl font-bold text-gray-900">
              {data.jobs.length}
            </p>
          </div>
          <div className="p-5 bg-white border border-gray-200 rounded-xl">
            <p className="text-sm text-gray-500">Applications received</p>
            <p className="text-3xl font-bold text-gray-900">
              {data.applications.length}
            </p>
          </div>
        </div>

        <h2 className="mb-3 text-xl font-semibold text-gray-900">
          My Posted Jobs
        </h2>
        <div className="flex flex-col gap-3 mb-8">
          {data.jobs.length === 0 && (
            <p className="text-sm text-gray-500">No jobs posted yet.</p>
          )}
          {data.jobs.map((j) => (
            <div
              key={j._id}
              className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl"
            >
              <div>
                <h3 className="font-semibold text-gray-900">{j.title}</h3>
                <p className="text-sm text-gray-500">
                  ₹{j.budget} · {j.status}
                </p>
              </div>
              <Link
                to={`/job/${j._id}`}
                className="text-sm font-medium text-indigo-600 hover:underline"
              >
                View
              </Link>
            </div>
          ))}
        </div>

        <h2 className="mb-3 text-xl font-semibold text-gray-900">
          Applications Received
        </h2>
        <div className="flex flex-col gap-3">
          {data.applications.length === 0 && (
            <p className="text-sm text-gray-500">No applications yet.</p>
          )}
          {data.applications.map((a) => (
            <Link
              key={a._id}
              to={`/job/${a.jobId?._id}`}
              className="block p-4 transition bg-white border border-gray-200 rounded-xl hover:border-indigo-300 hover:shadow-sm"
            >
              <p className="font-medium text-gray-900">
                {a.userId?.name}{" "}
                <span className="font-normal text-gray-400">→</span>{" "}
                {a.jobId?.title}
              </p>
              <p className="mt-1 text-sm text-gray-600">{a.message}</p>
              <span
                className={`inline-block mt-2 text-xs px-2 py-1 rounded-full font-medium ${
                  a.status === "accepted"
                    ? "bg-green-50 text-green-700"
                    : a.status === "rejected"
                      ? "bg-red-50 text-red-700"
                      : "bg-yellow-50 text-yellow-700"
                }`}
              >
                {a.status}
              </span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl px-6 py-10 mx-auto">
      <h1 className="mb-1 text-3xl font-bold text-gray-900">My Applications</h1>
      <p className="mb-8 text-gray-500">Track the jobs you've applied to.</p>

      {apps.length === 0 && (
        <div className="p-12 text-center bg-white border border-gray-200 rounded-xl">
          <p className="text-gray-500">No applications yet.</p>
          <Link
            to="/"
            className="inline-block mt-3 font-medium text-indigo-600 hover:underline"
          >
            Browse jobs
          </Link>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {apps.map((a) => (
          <Link
            key={a._id}
            to={`/job/${a.jobId?._id}`}
            className="block p-5 transition bg-white border border-gray-200 rounded-xl hover:border-indigo-300 hover:shadow-sm"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">{a.jobId?.title}</h3>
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
            </div>
            <p className="mt-1 text-sm text-gray-500">
              Budget: ₹{a.jobId?.budget}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

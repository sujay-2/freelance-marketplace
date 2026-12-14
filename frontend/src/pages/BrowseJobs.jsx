import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getJobs } from "../api";

export default function BrowseJobs({ user }) {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getJobs()
      .then((res) => setJobs(res.data))
      .catch(console.log)
      .finally(() => setLoading(false));
  }, []);

  const filtered = jobs.filter(
    (j) =>
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.description.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="max-w-6xl px-6 py-10 mx-auto">
      <div className="p-10 mb-8 text-white bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl">
        <h1 className="mb-3 text-4xl font-bold">
          Talent deserves a better platform.
        </h1>

        <p className="max-w-xl mb-6 text-indigo-100">
          Connect. Collaborate. Create. Discover a new way to work with a
          decentralized freelance ecosystem..
        </p>
        {!user && (
          <Link
            to="/signup"
            className="inline-block bg-white text-indigo-700 font-semibold px-6 py-2.5 rounded-lg hover:bg-indigo-50 transition"
          >
            Get started
          </Link>
        )}
      </div>

      <div className="flex items-center justify-between gap-4 mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          Open Jobs{" "}
          <span className="font-normal text-gray-400">({filtered.length})</span>
        </h2>
        <input
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-64 px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {loading && <p className="text-gray-500">Loading jobs...</p>}

      {!loading && filtered.length === 0 && (
        <div className="p-12 text-center bg-white border border-gray-200 rounded-xl">
          <p className="text-gray-500">No jobs found. Check back later!</p>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((job) => (
          <div
            key={job._id}
            className="p-5 transition bg-white border border-gray-200 rounded-xl hover:shadow-md hover:border-indigo-200"
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold leading-snug text-gray-900">
                {job.title}
              </h3>
              <span className="px-2 py-1 ml-2 text-xs font-medium text-green-700 rounded-full bg-green-50 whitespace-nowrap">
                {job.status}
              </span>
            </div>
            <p className="mb-3 text-sm text-gray-600 line-clamp-2">
              {job.description}
            </p>
            <div className="flex flex-wrap gap-1 mb-3">
              {job.skills?.slice(0, 3).map((s, i) => (
                <span
                  key={i}
                  className="px-2 py-1 text-xs text-indigo-700 rounded bg-indigo-50"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div>
                <p className="font-bold text-gray-900">₹{job.budget}</p>
                <p className="text-xs text-gray-500">Due {job.deadline}</p>
              </div>
              <Link
                to={`/job/${job._id}`}
                className="text-sm bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1.5 rounded-lg font-medium transition"
              >
                View
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

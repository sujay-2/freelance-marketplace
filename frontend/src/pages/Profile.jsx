import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "../api";

export default function Profile({ user, setUser }) {
  const [form, setForm] = useState({ name: "", email: "", skills: "" });
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getProfile()
      .then((res) => {
        setForm({
          name: res.data.name,
          email: res.data.email,
          skills: (res.data.skills || []).join(", "),
        });
      })
      .catch(console.log);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await updateProfile({
        name: form.name,
        email: form.email,
        skills: form.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      localStorage.setItem("user", JSON.stringify(res.data));
      setUser(res.data);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <p className="p-10 text-gray-500">Please login</p>;

  return (
    <div className="max-w-2xl px-6 py-10 mx-auto">
      <h1 className="mb-1 text-3xl font-bold text-gray-900">My Profile</h1>
      <p className="mb-8 text-gray-500">Update your personal information.</p>

      <div className="p-8 bg-white border border-gray-200 shadow-sm rounded-2xl">
        <div className="flex items-center gap-4 pb-6 mb-6 border-b border-gray-100">
          <div className="flex items-center justify-center w-16 h-16 text-2xl font-bold text-indigo-700 bg-indigo-100 rounded-full">
            {user.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="text-lg font-semibold text-gray-900">{user.name}</p>
            <p className="text-sm text-gray-500 capitalize">{user.role}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Full name
            </label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          {user.role === "user" && (
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Skills (comma separated)
              </label>
              <input
                value={form.skills}
                placeholder="react, node, mongodb"
                onChange={(e) => setForm({ ...form, skills: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}
          <div className="flex items-center gap-3">
            <button
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white py-2.5 px-6 rounded-lg font-medium transition"
            >
              {loading ? "Saving..." : "Save changes"}
            </button>
            {saved && (
              <span className="text-sm font-medium text-green-600">
                ✓ Saved
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

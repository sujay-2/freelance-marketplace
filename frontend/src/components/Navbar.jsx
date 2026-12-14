import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  const navLink = (to, label) => {
    const active = location.pathname === to;
    return (
      <Link
        to={to}
        className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
          active
            ? "bg-indigo-50 text-indigo-700"
            : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between max-w-6xl px-6 py-3 mx-auto">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 font-bold text-white bg-indigo-600 rounded-lg">
              D
            </div>
            <span className="text-xl font-bold text-gray-900">Dimension</span>
          </Link>
          <div className="items-center hidden gap-1 md:flex">
            {navLink("/", "Browse Jobs")}
            {user?.role === "admin" && navLink("/post", "Post Job")}
            {user && navLink("/dashboard", "Dashboard")}
          </div>
        </div>

        {user ? (
          <div className="flex items-center gap-3">
            <Link
              to="/profile"
              className="items-center hidden gap-2 sm:flex hover:opacity-80"
            >
              <div className="flex items-center justify-center w-8 h-8 text-sm font-bold text-indigo-700 bg-indigo-100 rounded-full">
                {user.name?.[0]?.toUpperCase()}
              </div>
              <div className="text-sm">
                <p className="font-medium leading-tight text-gray-900">
                  {user.name}
                </p>
                <p className="text-xs text-gray-500 capitalize">{user.role}</p>
              </div>
            </Link>
            <button
              onClick={logout}
              className="px-3 py-2 text-sm text-gray-600 transition rounded-lg hover:text-red-600 hover:bg-red-50"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 text-sm font-medium text-white transition bg-indigo-600 rounded-lg hover:bg-indigo-700"
            >
              Sign up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

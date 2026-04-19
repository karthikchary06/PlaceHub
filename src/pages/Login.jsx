import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginSuccess } from "../redux/slices/authSlice";
import { MOCK_USERS } from "../helpers/mockData";
import { GraduationCap, Eye, EyeOff, AlertCircle } from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const DEMO = [
    {
      label: "Student",
      email: "arjun@student.edu",
      password: "pass123",
      color: "var(--success)",
    },
    {
      label: "Recruiter",
      email: "ravi@techcorp.com",
      password: "pass123",
      color: "var(--warning)",
    },
    {
      label: "Admin",
      email: "admin@college.edu",
      password: "pass123",
      color: "var(--brand-light)",
    },
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      const found = MOCK_USERS.find(
        (u) => u.email === email && u.password === password,
      );
      if (found) {
        dispatch(
          loginSuccess({ user: found, token: "mock-token-" + found.id }),
        );
        navigate("/dashboard");
      } else {
        setError("Invalid email or password.");
      }
      setLoading(false);
    }, 600);
  };

  const quickLogin = (demo) => {
    setEmail(demo.email);
    setPassword(demo.password);
    setError("");
  };

  return (
    <div
      className="flex min-h-screen"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="fixed z-20 top-4 right-4">
        <ThemeToggle />
      </div>

      {/* Left panel */}
      <div
        className="flex-col justify-between hidden w-1/2 p-12 lg:flex"
        style={{
          background: "var(--bg-card)",
          borderRight: "1px solid var(--border)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center w-10 h-10 rounded-xl"
            style={{ background: "var(--brand)" }}
          >
            <GraduationCap size={20} color="white" />
          </div>
          <span
            className="text-lg font-bold"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            PlaceHub
          </span>
        </div>

        <div>
          <h1
            className="mb-4 text-4xl font-bold leading-tight"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Your Career Starts
            <br />
            <span style={{ color: "var(--brand-light)" }}>Right Here.</span>
          </h1>
          <p
            className="text-base leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            A centralized platform connecting students with top recruiters.
            Track applications, get smart job matches, and land your dream job.
          </p>

          <div className="grid grid-cols-3 gap-4 mt-10">
            {[
              ["150+", "Companies"],
              ["500+", "Students"],
              ["95%", "Placement Rate"],
            ].map(([num, label]) => (
              <div key={label} className="p-4 text-center card">
                <div
                  className="mb-1 text-2xl font-bold"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    color: "var(--brand-light)",
                  }}
                >
                  {num}
                </div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
          © 2025 PlaceHub — Smart College Placement System
        </p>
      </div>

      {/* Right panel */}
      <div className="flex items-center justify-center flex-1 p-6">
        <div className="w-full max-w-md animate-fade-in">
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div
              className="flex items-center justify-center w-9 h-9 rounded-xl"
              style={{ background: "var(--brand)" }}
            >
              <GraduationCap size={18} color="white" />
            </div>
            <span
              className="text-lg font-bold"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              PlaceHub
            </span>
          </div>

          <h2 className="mb-1 text-2xl font-bold">Welcome back</h2>
          <p className="mb-8 text-sm" style={{ color: "var(--text-muted)" }}>
            Sign in to continue to your dashboard
          </p>

          <div className="mb-6">
            <div className="flex gap-2">
              {DEMO.map((demo) => (
                <button
                  key={demo.label}
                  type="button"
                  onClick={() => quickLogin(demo)}
                  className="flex-1 py-2 text-xs font-semibold transition-all border rounded-lg"
                  style={{
                    borderColor: demo.color,
                    color: demo.color,
                    background: "transparent",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.background = demo.color + "20")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  {demo.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="label">Email Address</label>
              <input
                className="input-field"
                type="email"
                placeholder="you@college.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <input
                  className="pr-10 input-field"
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute -translate-y-1/2 right-3 top-1/2"
                  style={{ color: "var(--text-muted)" }}
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <div
                className="flex items-center gap-2 p-3 text-sm rounded-lg"
                style={{
                  background: "rgba(250,82,82,0.1)",
                  color: "var(--danger)",
                  border: "1px solid rgba(250,82,82,0.2)",
                }}
              >
                <AlertCircle size={14} /> {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 mt-2 btn-primary disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

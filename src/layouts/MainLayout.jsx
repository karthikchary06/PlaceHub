import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import Notification from "../components/Notification";
import ThemeToggle from "../components/ThemeToggle";
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  User,
  Shield,
  Users,
  LogOut,
  GraduationCap,
  ChevronRight,
  Menu,
  Settings,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const NAV = {
  student: [
    { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/jobs", icon: Briefcase, label: "Browse Jobs" },
    { to: "/applications", icon: FileText, label: "My Applications" },
    { to: "/profile", icon: User, label: "My Profile" },
  ],
  recruiter: [
    { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/recruiter", icon: Users, label: "Recruiter Panel" },
    { to: "/jobs", icon: Briefcase, label: "View Jobs" },
  ],
  admin: [
    { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/admin", icon: Shield, label: "Admin Panel" },
    { to: "/jobs", icon: Briefcase, label: "All Jobs" },
    { to: "/applications", icon: FileText, label: "All Applications" },
  ],
};

const ROLE_BADGE = {
  student: "badge-student",
  recruiter: "badge-recruiter",
  admin: "badge-admin",
};

export default function MainLayout() {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileMenuRef = useRef(null);

  const links = NAV[user?.role] || [];
  const canViewProfile = user?.role === "student";

  const handleLogout = () => {
    setProfileOpen(false);
    dispatch(logout());
    navigate("/login");
  };

  useEffect(() => {
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div
        className="flex items-center gap-3 px-4 py-5 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <div
          className="flex items-center justify-center flex-shrink-0 w-8 h-8 rounded-lg"
          style={{ background: "var(--brand)" }}
        >
          <GraduationCap size={16} color="white" />
        </div>
        <span
          className="text-base font-bold"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          PlaceHub
        </span>
      </div>

      {/* User info */}
      <div
        className="px-4 py-4 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center flex-shrink-0 text-sm font-bold rounded-full w-9 h-9"
            style={{
              background: "var(--brand-glow)",
              color: "var(--brand-light)",
              border: "1px solid rgba(76,110,245,0.3)",
            }}
          >
            {user?.name?.charAt(0)}
          </div>
          <div className="min-w-0">
            <p
              className="text-sm font-semibold truncate"
              style={{ color: "var(--text-primary)" }}
            >
              {user?.name}
            </p>
            <span className={ROLE_BADGE[user?.role]}>{user?.role}</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <p
          className="px-3 mb-2 text-xs font-semibold tracking-widest uppercase"
          style={{ color: "var(--text-muted)" }}
        >
          Navigation
        </p>
        {links.map(({ to, icon: Icon, label }) => (
          <button
            key={to}
            onClick={() => {
              navigate(to);
              setMobileOpen(false);
            }}
            className={`sidebar-link w-full ${location.pathname === to ? "active" : ""}`}
          >
            <Icon size={16} />
            <span className="flex-1 text-left">{label}</span>
            {location.pathname === to && <ChevronRight size={14} />}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div
        className="px-3 py-4 border-t"
        style={{ borderColor: "var(--border)" }}
      >
        <button
          onClick={handleLogout}
          className="w-full text-left sidebar-link"
          style={{ color: "var(--danger)" }}
        >
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Desktop Sidebar */}
      <aside
        className="flex-col flex-shrink-0 hidden border-r lg:flex w-60"
        style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
          <aside
            className="relative flex flex-col w-64 border-r"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border)",
            }}
          >
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top navbar */}
        <header
          className="flex items-center justify-between flex-shrink-0 gap-3 px-4 py-3 border-b sm:px-5 lg:px-6"
          style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
        >
          <div className="flex items-center flex-1 min-w-0 gap-3">
            <button
              className="p-2 rounded-lg lg:hidden"
              onClick={() => setMobileOpen(true)}
              style={{ color: "var(--text-secondary)" }}
            >
              <Menu size={18} />
            </button>
            <div className="min-w-0">
              <h2
                className="text-sm font-bold truncate sm:text-base"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {links.find((l) => l.to === location.pathname)?.label ||
                  "Dashboard"}
              </h2>
              <p
                className="hidden text-xs sm:block"
                style={{ color: "var(--text-muted)" }}
              >
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
          <div className="flex items-center flex-shrink-0 gap-1 sm:gap-2">
            <ThemeToggle compact />
            <Notification />
            <div className="relative" ref={profileMenuRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                className="flex items-center justify-center w-8 h-8 text-sm font-bold rounded-full transition-all"
                style={{
                  background: "var(--brand-glow)",
                  color: "var(--brand-light)",
                  border: "1px solid rgba(76,110,245,0.3)",
                }}
                aria-label="Open account menu"
              >
                {user?.name?.charAt(0)}
              </button>

              {profileOpen && (
                <div
                  className="absolute right-0 z-50 w-52 p-2 mt-2 border shadow-2xl sm:w-56 rounded-xl animate-fade-in"
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div
                    className="px-3 py-2 mb-2 border-b"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <p
                      className="text-sm font-semibold truncate"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {user?.name}
                    </p>
                    <p
                      className="text-xs capitalize"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {user?.role}
                    </p>
                  </div>

                  {canViewProfile && (
                    <button
                      type="button"
                      onClick={() => navigate("/profile")}
                      className="flex items-center w-full gap-2 px-3 py-2 text-sm text-left rounded-lg transition-all"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <Settings size={15} />
                      <span>My Profile</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center w-full gap-2 px-3 py-2 text-sm text-left rounded-lg transition-all"
                    style={{ color: "var(--danger)" }}
                  >
                    <LogOut size={15} />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 overflow-y-auto sm:p-5 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

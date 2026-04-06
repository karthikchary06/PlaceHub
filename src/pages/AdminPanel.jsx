import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  updateStatus,
  bulkUpdateStatus,
} from "../redux/slices/applicationSlice";
import { addNotification } from "../redux/slices/notificationSlice";
import { MOCK_USERS } from "../helpers/mockData";
import StatusBadge from "../components/StatusBadge";
import { Users, Briefcase, FileText, Search, Shield } from "lucide-react";

const TABS = ["Students", "Companies", "Applications"];

export default function AdminPanel() {
  const [tab, setTab] = useState("Students");
  const [search, setSearch] = useState("");
  const jobs = useSelector((s) => s.jobs.jobs);
  const applications = useSelector((s) => s.applications.applications);
  const dispatch = useDispatch();

  const students = MOCK_USERS.filter((u) => u.role === "student");
  const recruiters = MOCK_USERS.filter((u) => u.role === "recruiter");

  const filteredStudents = students.filter(
    (s) =>
      !search ||
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.branch?.toLowerCase().includes(search.toLowerCase()),
  );

  const handleStatusChange = (id, status) => {
    dispatch(updateStatus({ id, status }));
    dispatch(
      addNotification({
        title: "Status Updated",
        message: `Application updated to ${status}`,
      }),
    );
  };

  const TAB_ICONS = {
    Students: Users,
    Companies: Briefcase,
    Applications: FileText,
  };


  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div
          className="p-2 rounded-xl"
          style={{ background: "rgba(76,110,245,0.1)" }}
        >
          <Shield size={20} style={{ color: "var(--brand-light)" }} />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Admin Panel</h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            Training & Placement Office
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-3">
        {[
          [students.length, "Students", "#4c6ef5"],
          [jobs.length, "Jobs", "#12b886"],
          [applications.length, "Applications", "#f59f00"],
        ].map(([v, l, c]) => (
          <div key={l} className="text-center stat-card">
            <p
              className="mb-1 text-2xl font-bold"
              style={{ fontFamily: "Inter, sans-serif", color: c }}
            >
              {v}
            </p>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              {l}
            </p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div
        className="grid grid-cols-1 gap-1 p-1 mb-6 rounded-xl sm:grid-cols-3"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
        }}
      >
        {TABS.map((t) => {
          const Icon = TAB_ICONS[t];
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="flex items-center justify-center gap-2 py-2 text-sm font-medium transition-all rounded-lg"
              style={{
                background: tab === t ? "var(--brand)" : "transparent",
                color: tab === t ? "white" : "var(--text-muted)",
              }}
            >
              <Icon size={14} />
              {t}
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search
          size={14}
          className="absolute -translate-y-1/2 left-3 top-1/2"
          style={{ color: "var(--text-muted)" }}
        />
        <input
          className="input-field pl-9"
          placeholder={`Search ${tab.toLowerCase()}...`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Students Tab */}
      {tab === "Students" && (
        <div className="overflow-hidden card">
          <div className="divide-y" style={{ borderColor: "var(--border)" }}>
            {filteredStudents.map((s) => {
              const myApps = applications.filter((a) => a.studentId === s.id);
              return (
                <div
                  key={s.id}
                  className="grid gap-3 px-4 py-4 transition-all sm:grid-cols-5 sm:items-center sm:px-5"
                  style={{ background: "transparent" }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.background = "rgba(76,110,245,0.03)")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  <div className="flex items-center gap-3 sm:col-span-2">
                    <div
                      className="flex items-center justify-center flex-shrink-0 w-8 h-8 text-sm font-bold rounded-full"
                      style={{
                        background: "var(--brand-glow)",
                        color: "var(--brand-light)",
                        border: "1px solid rgba(76,110,245,0.2)",
                      }}
                    >
                      {s.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">{s.name}</p>
                      <p
                        className="text-xs truncate"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {s.email}
                      </p>
                    </div>
                  </div>
                  <span
                    className="text-sm px-2 py-0.5 rounded w-fit"
                    style={{
                      background: "var(--bg-primary)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {s.branch}
                  </span>
                  <span
                    className="text-sm font-semibold"
                    style={{
                      color:
                        s.cgpa >= 8
                          ? "#12b886"
                          : s.cgpa >= 7
                            ? "#f59f00"
                            : "#fa5252",
                    }}
                  >
                    {s.cgpa}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{myApps.length}</span>
                    {myApps.length > 0 && (
                      <div className="flex gap-1">
                        {myApps.slice(0, 2).map((a) => (
                          <StatusBadge key={a.id} status={a.status} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Companies Tab */}
      {tab === "Companies" && (
        <div className="space-y-3">
          {[...new Set(jobs.map((j) => j.company))]
            .filter(
              (c) => !search || c.toLowerCase().includes(search.toLowerCase()),
            )
            .map((company) => {
              const companyJobs = jobs.filter((j) => j.company === company);
              const companyApps = applications.filter((a) =>
                companyJobs.some((j) => j.id === a.jobId),
              );
              return (
                <div key={company} className="p-5 card">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="flex items-center justify-center w-10 h-10 text-sm font-bold rounded-xl"
                        style={{
                          background: "rgba(76,110,245,0.1)",
                          color: "var(--brand-light)",
                          border: "1px solid rgba(76,110,245,0.2)",
                        }}
                      >
                        {company.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold">{company}</h3>
                        <p
                          className="text-xs"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {companyJobs.length} jobs · {companyApps.length}{" "}
                          applicants
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {companyJobs.slice(0, 2).map((j) => (
                        <span
                          key={j.id}
                          className="text-xs px-2.5 py-1 rounded-lg"
                          style={{
                            background: "var(--bg-primary)",
                            color: "var(--text-secondary)",
                            border: "1px solid var(--border)",
                          }}
                        >
                          {j.title}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      )}

      {/* Applications Tab */}
      {tab === "Applications" && (
        <div className="overflow-hidden card">
          <div className="divide-y" style={{ borderColor: "var(--border)" }}>
            {applications
              .filter(
                (a) =>
                  !search ||
                  a.studentName.toLowerCase().includes(search.toLowerCase()) ||
                  a.jobTitle.toLowerCase().includes(search.toLowerCase()),
              )
              .map((app) => (
                <div
                  key={app.id}
                  className="grid gap-3 px-4 py-4 sm:grid-cols-4 sm:items-center sm:px-5"
                >
                  <div>
                    <p className="text-sm font-medium">{app.studentName}</p>
                    <p
                      className="text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {app.branch}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm truncate">{app.jobTitle}</p>
                    <p
                      className="text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {app.company}
                    </p>
                  </div>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {app.appliedDate}
                  </p>
                  <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center">
                    <StatusBadge status={app.status} />
                    <select
                      value={app.status}
                      onChange={(e) =>
                        handleStatusChange(app.id, e.target.value)
                      }
                      className="px-2 py-1 text-xs rounded-lg outline-none"
                      style={{
                        background: "var(--bg-primary)",
                        border: "1px solid var(--border)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <option>Applied</option>
                      <option>Shortlisted</option>
                      <option>Rejected</option>
                    </select>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

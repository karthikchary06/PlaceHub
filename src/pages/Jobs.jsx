import { useState } from "react";
import { useSelector } from "react-redux";
import {
  Search,
  Filter,
  MapPin,
  DollarSign,
  Users,
  Clock,
  Zap,
  X,
  ChevronRight,
} from "lucide-react";
import JobCard from "../components/JobCard";
import EmptyState from "../components/EmptyState";
import { getMatchDetails, isEligible } from "../helpers/smartMatch";
import { useDispatch } from "react-redux";
import { addApplication } from "../redux/slices/applicationSlice";
import { addNotification } from "../redux/slices/notificationSlice";
import StatusBadge from "../components/StatusBadge";

export default function Jobs() {
  const { user } = useSelector((s) => s.auth);
  const jobs = useSelector((s) => s.jobs.jobs);
  const applications = useSelector((s) => s.applications.applications);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [branch, setBranch] = useState("");
  const [minCGPA, setMinCGPA] = useState("");
  const [selected, setSelected] = useState(null);
  const [appliedLocal, setAppliedLocal] = useState({});

  const branches = [...new Set(jobs.flatMap((j) => j.branches))].sort();

  const filtered = jobs.filter((j) => {
    const s = search.toLowerCase();
    const matchSearch =
      !s ||
      j.title.toLowerCase().includes(s) ||
      j.company.toLowerCase().includes(s) ||
      j.skills.some((sk) => sk.toLowerCase().includes(s));
    const matchBranch = !branch || j.branches.includes(branch);
    const matchCGPA = !minCGPA || j.minCGPA <= parseFloat(minCGPA);
    return matchSearch && matchBranch && matchCGPA;
  });

  const alreadyApplied = (jobId) =>
    applications.some((a) => a.studentId === user?.id && a.jobId === jobId) ||
    appliedLocal[jobId];

  const handleApply = (job) => {
    if (alreadyApplied(job.id)) return;
    dispatch(
      addApplication({
        id: "a" + Date.now(),
        studentId: user.id,
        jobId: job.id,
        status: "Applied",
        appliedDate: new Date().toISOString().split("T")[0],
        studentName: user.name,
        jobTitle: job.title,
        company: job.company,
        branch: user.branch,
        cgpa: user.cgpa,
      }),
    );
    dispatch(
      addNotification({
        title: "Application Submitted!",
        message: `You applied to ${job.title} at ${job.company}`,
      }),
    );
    setAppliedLocal((prev) => ({ ...prev, [job.id]: true }));
  };

  const clearFilters = () => {
    setSearch("");
    setBranch("");
    setMinCGPA("");
  };
  const hasFilters = search || branch || minCGPA;


  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="mb-1 text-2xl font-bold">Browse Jobs</h1>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          {filtered.length} opportunities available
        </p>
      </div>

      {/* Filters */}
      <div className="p-4 mb-6 card">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={14}
              className="absolute -translate-y-1/2 left-3 top-1/2"
              style={{ color: "var(--text-muted)" }}
            />
            <input
              className="input-field pl-9"
              placeholder="Search jobs, companies, skills..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="input-field sm:w-40"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
          >
            <option value="">All Branches</option>
            {branches.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          <select
            className="input-field sm:w-40"
            value={minCGPA}
            onChange={(e) => setMinCGPA(e.target.value)}
          >
            <option value="">Any CGPA</option>
            <option value="10">CGPA ≤ 6.5</option>
            <option value="7.5">CGPA ≤ 7.5</option>
            <option value="8">CGPA ≤ 8.0</option>
            <option value="9">CGPA ≤ 9.0</option>
          </select>
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center flex-shrink-0 gap-2 btn-ghost"
            >
              <X size={14} /> Clear
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-6 xl:flex-row">
        {/* Job List */}
        <div
          className={`flex-1 ${selected ? "hidden xl:block xl:w-1/2" : "w-full"}`}
        >
          {filtered.length === 0 ? (
            <EmptyState
              icon="🔍"
              title="No jobs found"
              message="Try adjusting your filters or search terms."
            />
          ) : (
            <div className="space-y-4">
              {filtered.map((job) => (
                <div
                  key={job.id}
                  onClick={() => setSelected(job)}
                  className={`card p-5 cursor-pointer transition-all ${selected?.id === job.id ? "border-blue-500" : ""}`}
                  style={{
                    borderColor:
                      selected?.id === job.id ? "var(--brand)" : undefined,
                  }}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          className="text-base font-bold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {job.title}
                        </h3>
                        {user?.role === "student" &&
                          (() => {
                            const m = getMatchDetails(user, job);
                            return (
                              <span
                                className="px-2 py-0.5 rounded-full text-xs font-bold flex items-center gap-1"
                                style={{
                                  background:
                                    m.percent >= 75
                                      ? "rgba(18,184,134,0.15)"
                                      : m.percent >= 50
                                        ? "rgba(245,159,0,0.15)"
                                        : "rgba(250,82,82,0.15)",
                                  color:
                                    m.percent >= 75
                                      ? "#12b886"
                                      : m.percent >= 50
                                        ? "#f59f00"
                                        : "#fa5252",
                                }}
                              >
                                <Zap size={10} />
                                {m.percent}% match
                              </span>
                            );
                          })()}
                      </div>
                      <p
                        className="text-sm font-medium mt-0.5"
                        style={{ color: "var(--brand-light)" }}
                      >
                        {job.company}
                      </p>
                    </div>
                    <span
                      className="text-xs px-2.5 py-1 rounded-lg ml-2 flex-shrink-0"
                      style={{
                        background: "rgba(76,110,245,0.1)",
                        color: "var(--brand-light)",
                        border: "1px solid rgba(76,110,245,0.2)",
                      }}
                    >
                      {job.type}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3 mb-3">
                    {[
                      [<MapPin size={11} />, job.location],
                      [<DollarSign size={11} />, job.salary],
                      [<Users size={11} />, `${job.openings} openings`],
                      [<Clock size={11} />, `CGPA ≥ ${job.minCGPA}`],
                    ].map(([icon, text], i) => (
                      <span
                        key={i}
                        className="flex items-center gap-1 text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {icon}
                        {text}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {job.skills.slice(0, 4).map((s) => (
                      <span
                        key={s}
                        className="text-xs px-2 py-0.5 rounded"
                        style={{
                          background: "rgba(76,110,245,0.08)",
                          color: "var(--brand-light)",
                          border: "1px solid rgba(76,110,245,0.12)",
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div
                    className="flex flex-col gap-3 pt-3 border-t sm:flex-row sm:items-center sm:justify-between"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div className="flex gap-1">
                      {job.branches.slice(0, 3).map((b) => (
                        <span
                          key={b}
                          className="text-xs px-1.5 py-0.5 rounded"
                          style={{
                            background: "var(--bg-primary)",
                            color: "var(--text-muted)",
                          }}
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                    {user?.role === "student" && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleApply(job);
                        }}
                        disabled={
                          alreadyApplied(job.id) || !isEligible(user, job)
                        }
                        className="w-full text-xs btn-primary sm:w-auto px-3 py-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {alreadyApplied(job.id)
                          ? "✓ Applied"
                          : !isEligible(user, job)
                            ? "Not Eligible"
                            : "Apply Now"}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Job Detail Panel */}
        {selected && (
          <div className="w-full xl:w-1/2 animate-slide-in">
            <div className="p-4 sm:p-6 card xl:sticky xl:top-0">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold">{selected.title}</h2>
                  <p
                    className="font-medium mt-0.5"
                    style={{ color: "var(--brand-light)" }}
                  >
                    {selected.company}
                  </p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="p-1.5 rounded-lg transition-all lg:hidden"
                  style={{ color: "var(--text-muted)" }}
                >
                  <X size={16} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 mb-5 sm:grid-cols-2">
                {[
                  [<MapPin size={13} />, "Location", selected.location],
                  [<DollarSign size={13} />, "Package", selected.salary],
                  [<Users size={13} />, "Openings", selected.openings],
                  [<Clock size={13} />, "Min CGPA", selected.minCGPA],
                ].map(([icon, label, val]) => (
                  <div
                    key={label}
                    className="p-3 rounded-lg"
                    style={{ background: "var(--bg-primary)" }}
                  >
                    <div
                      className="flex items-center gap-1.5 mb-1"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {icon}
                      <span className="text-xs">{label}</span>
                    </div>
                    <p className="text-sm font-semibold">{val}</p>
                  </div>
                ))}
              </div>

              <div className="mb-5">
                <p className="label">Description</p>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {selected.description}
                </p>
              </div>

              <div className="mb-5">
                <p className="label">Required Skills</p>
                <div className="flex flex-wrap gap-2">
                  {selected.skills.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1 text-sm rounded-lg"
                      style={{
                        background: "rgba(76,110,245,0.1)",
                        color: "var(--brand-light)",
                        border: "1px solid rgba(76,110,245,0.2)",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <p className="label">Eligible Branches</p>
                <div className="flex flex-wrap gap-2">
                  {selected.branches.map((b) => (
                    <span
                      key={b}
                      className="px-3 py-1 text-sm rounded-lg"
                      style={{
                        background: "var(--bg-primary)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              {user?.role === "student" &&
                (() => {
                  const m = getMatchDetails(user, selected);
                  return (
                    <div
                      className="p-4 mb-5 border rounded-xl"
                      style={{
                        background: "rgba(76,110,245,0.05)",
                        borderColor: "rgba(76,110,245,0.2)",
                      }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <p className="flex items-center gap-2 text-sm font-bold">
                          <Zap
                            size={14}
                            style={{ color: "var(--brand-light)" }}
                          />
                          Smart Match
                        </p>
                        <span
                          className="text-lg font-bold"
                          style={{
                            color:
                              m.percent >= 75
                                ? "#12b886"
                                : m.percent >= 50
                                  ? "#f59f00"
                                  : "#fa5252",
                          }}
                        >
                          {m.percent}%
                        </span>
                      </div>
                      <div
                        className="w-full h-2 mb-4 rounded-full"
                        style={{ background: "var(--border)" }}
                      >
                        <div
                          className="h-full transition-all duration-500 rounded-full"
                          style={{
                            width: m.percent + "%",
                            background:
                              m.percent >= 75
                                ? "#12b886"
                                : m.percent >= 50
                                  ? "#f59f00"
                                  : "#fa5252",
                          }}
                        />
                      </div>
                      <p
                        className="mb-2 text-xs font-semibold"
                        style={{ color: "var(--text-muted)" }}
                      >
                        Improvement Tips:
                      </p>
                      <ul className="space-y-1.5">
                        {m.suggestions.map((s, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            <span
                              style={{ color: "var(--brand-light)" }}
                              className="flex-shrink-0"
                            >
                              {i + 1}.
                            </span>
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })()}

              {user?.role === "student" && (
                <button
                  onClick={() => handleApply(selected)}
                  disabled={
                    alreadyApplied(selected.id) || !isEligible(user, selected)
                  }
                  className="w-full py-3 text-sm btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {alreadyApplied(selected.id)
                    ? "✓ Already Applied"
                    : !isEligible(user, selected)
                      ? "Not Eligible for this Job"
                      : "Apply for this Position"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

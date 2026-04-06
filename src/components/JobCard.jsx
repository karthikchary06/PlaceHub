import {
  MapPin,
  DollarSign,
  Users,
  Clock,
  ChevronRight,
  Zap,
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { addApplication } from "../redux/slices/applicationSlice";
import { addNotification } from "../redux/slices/notificationSlice";
import { getMatchDetails, isEligible } from "../helpers/smartMatch";
import { useState } from "react";

export default function JobCard({ job, showApply = false, onViewDetail }) {
  const { user } = useSelector((s) => s.auth);
  const applications = useSelector((s) => s.applications.applications);
  const dispatch = useDispatch();
  const [applied, setApplied] = useState(false);

  const alreadyApplied = applications.some(
    (a) => a.studentId === user?.id && a.jobId === job.id,
  );
  const eligible = user?.role === "student" ? isEligible(user, job) : true;
  const match = user?.role === "student" ? getMatchDetails(user, job) : null;

  const handleApply = (e) => {
    e.stopPropagation();
    if (alreadyApplied || applied) return;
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
    setApplied(true);
  };

  return (
    <div
      className="p-5 cursor-pointer card group"
      onClick={() => onViewDetail && onViewDetail(job)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3
              className="text-base font-bold truncate"
              style={{ color: "var(--text-primary)" }}
            >
              {job.title}
            </h3>
            {match && (
              <span
                className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold flex-shrink-0"
                style={{
                  background:
                    match.percent >= 75
                      ? "rgba(18,184,134,0.15)"
                      : match.percent >= 50
                        ? "rgba(245,159,0,0.15)"
                        : "rgba(250,82,82,0.15)",
                  color:
                    match.percent >= 75
                      ? "#12b886"
                      : match.percent >= 50
                        ? "#f59f00"
                        : "#fa5252",
                }}
              >
                <Zap size={10} /> {match.percent}%
              </span>
            )}
          </div>
          <p
            className="text-sm font-medium"
            style={{ color: "var(--brand-light)" }}
          >
            {job.company}
          </p>
        </div>
        <div
          className="text-xs px-2.5 py-1 rounded-lg ml-2 flex-shrink-0"
          style={{
            background: "rgba(76,110,245,0.1)",
            color: "var(--brand-light)",
            border: "1px solid rgba(76,110,245,0.2)",
          }}
        >
          {job.type}
        </div>
      </div>

      <p
        className="mb-4 text-sm line-clamp-2"
        style={{ color: "var(--text-secondary)" }}
      >
        {job.description}
      </p>

      <div className="flex flex-wrap gap-3 mb-4">
        <span
          className="flex items-center gap-1.5 text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          <MapPin size={12} /> {job.location}
        </span>
        <span
          className="flex items-center gap-1.5 text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          <DollarSign size={12} /> {job.salary}
        </span>
        <span
          className="flex items-center gap-1.5 text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          <Users size={12} /> {job.openings} openings
        </span>
        <span
          className="flex items-center gap-1.5 text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          <Clock size={12} /> CGPA ≥ {job.minCGPA}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {job.skills.slice(0, 4).map((s) => (
          <span
            key={s}
            className="text-xs px-2 py-0.5 rounded"
            style={{
              background: "rgba(76,110,245,0.08)",
              color: "var(--brand-light)",
              border: "1px solid rgba(76,110,245,0.15)",
            }}
          >
            {s}
          </span>
        ))}
        {job.skills.length > 4 && (
          <span
            className="text-xs px-2 py-0.5 rounded"
            style={{ color: "var(--text-muted)" }}
          >
            +{job.skills.length - 4}
          </span>
        )}
      </div>

      <div
        className="flex items-center justify-between pt-3 border-t"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex flex-wrap gap-1">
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
        {showApply && user?.role === "student" && (
          <button
            onClick={handleApply}
            disabled={alreadyApplied || applied || !eligible}
            className="btn-primary text-xs px-3 py-1.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {alreadyApplied || applied
              ? "✓ Applied"
              : !eligible
                ? "Not Eligible"
                : "Apply Now"}
          </button>
        )}
        {!showApply && (
          <ChevronRight
            size={16}
            style={{ color: "var(--text-muted)" }}
            className="transition-transform group-hover:translate-x-1"
          />
        )}
      </div>
    </div>
  );
}

export default function EmptyState({ icon, title, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
      <div className="mb-2 text-5xl">{icon || "📭"}</div>
      <h3
        className="text-lg font-bold"
        style={{ color: "var(--text-primary)" }}
      >
        {title}
      </h3>
      <p className="max-w-xs text-sm" style={{ color: "var(--text-muted)" }}>
        {message}
      </p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

import { getStatusColor } from "../helpers/smartMatch";

export default function StatusBadge({ status }) {
  const colors = getStatusColor(status);
  return (
    <span
      style={{
        background: colors.bg,
        color: colors.color,
        border: `1px solid ${colors.border}`,
      }}
      className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
    >
      {status}
    </span>
  );
}

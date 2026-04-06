export default function Loader({ text = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
        style={{ borderColor: 'var(--brand)', borderTopColor: 'transparent' }} />
      <p style={{ color: 'var(--text-muted)' }} className="text-sm">{text}</p>
    </div>
  );
}

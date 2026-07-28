export default function Loader() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3">
      <div
        className="h-6 w-6 animate-spin rounded-full border-2 border-slate-200 border-t-slate-600"
        role="status"
        aria-label="Connecting"
      />
      <p className="text-xs text-slate-400">Establishing connection…</p>
    </div>
  );
}
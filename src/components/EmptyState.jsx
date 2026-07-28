export default function EmptyState() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 py-16 text-center">
      <svg
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
        aria-hidden="true"
        className="text-slate-300"
      >
        <rect x="6" y="12" width="44" height="30" rx="3" stroke="currentColor" strokeWidth="2" />
        <path
          d="M6 16 L28 32 L50 16"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <p className="text-sm font-medium text-slate-500">No activity yet</p>
      <p className="max-w-[220px] text-xs leading-relaxed text-slate-400">
        Messages from dispatch and floor staff will appear here as soon as they come in.
      </p>
    </div>
  );
}
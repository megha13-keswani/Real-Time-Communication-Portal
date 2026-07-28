import { STATUS } from "../hooks/useLiveFeed";

export default function StatusBanner({ connectionStatus, reconnectAttempt }) {
  if (connectionStatus === STATUS.CONNECTED) return null;

  const isConnecting = connectionStatus === STATUS.CONNECTING;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-center gap-2 border-b px-4 py-2 text-xs font-medium ${
        isConnecting
          ? "border-slate-200 bg-slate-50 text-slate-600"
          : "border-slate-300 bg-slate-900 text-white"
      }`}
    >
      <span
        className={`inline-block h-2 w-2 animate-pulse rounded-full ${
          isConnecting ? "bg-slate-400" : "bg-white"
        }`}
        aria-hidden="true"
      />
      {isConnecting
        ? "Connecting to live feed…"
        : `Connection lost. Attempting to reconnect${
            reconnectAttempt ? ` (attempt ${reconnectAttempt})` : ""
          }…`}
    </div>
  );
}
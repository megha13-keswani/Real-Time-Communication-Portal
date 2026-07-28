import { STATUS } from "../hooks/useLiveFeed";

export default function Header({ connectionStatus }) {
  const isConnected = connectionStatus === STATUS.CONNECTED;

  return (
    <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
      <div>
        <h1 className="text-sm font-semibold text-slate-900">
          Real-Time Communication Portal
        </h1>
        <p className="text-xs text-slate-400">Dispatch ↔ Floor Staff</p>
      </div>
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
          isConnected ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-500"
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${isConnected ? "bg-white" : "bg-slate-400"}`}
          aria-hidden="true"
        />
        {isConnected ? "Live" : "Offline"}
      </span>
    </div>
  );
}
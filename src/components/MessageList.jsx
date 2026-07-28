import { useCallback, useEffect, useRef } from "react";
import EmptyState from "./EmptyState";
import Loader from "./Loader";
import { STATUS } from "../hooks/useLiveFeed";

function MessageRow({ msg }) {
  const isOwn = msg.origin === "local";
  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[75%] rounded-lg px-3 py-2 text-sm leading-relaxed ${
          isOwn
            ? "bg-slate-900 text-white"
            : "border border-slate-200 bg-slate-100 text-slate-800"
        }`}
      >
        <p className="whitespace-pre-wrap break-words">{msg.text}</p>
        <span
          className={`mt-1 block text-[10px] uppercase tracking-wide ${
            isOwn ? "text-slate-300" : "text-slate-400"
          }`}
        >
          {msg.timestamp}
        </span>
      </div>
    </div>
  );
}

export default function MessageList({ messages, connectionStatus }) {
  const feedRef = useRef(null);
  const isAtBottomRef = useRef(true);

  const handleScroll = useCallback(() => {
    const el = feedRef.current;
    if (!el) return;
    isAtBottomRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
  }, []);

  useEffect(() => {
    const el = feedRef.current;
    if (!el || !isAtBottomRef.current) return;
    el.scrollTop = el.scrollHeight;
  }, [messages]);

  const isInitialLoad = connectionStatus === STATUS.CONNECTING && messages.length === 0;

  return (
    <div
      ref={feedRef}
      onScroll={handleScroll}
      role="log"
      aria-live="polite"
      aria-label="Live message feed"
      className="flex flex-1 flex-col gap-2 overflow-y-auto px-4 py-4"
    >
      {isInitialLoad ? (
        <Loader />
      ) : messages.length === 0 ? (
        <EmptyState />
      ) : (
        messages.map((msg) => <MessageRow key={msg.id} msg={msg} />)
      )}
    </div>
  );
}
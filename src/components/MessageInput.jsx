import { useCallback, useState } from "react";

export default function MessageInput({ onSend }) {
  const [draft, setDraft] = useState("");
  const isSendDisabled = draft.trim().length === 0;

  const submit = useCallback(() => {
    if (draft.trim().length === 0) return;
    onSend(draft);
    setDraft("");
  }, [draft, onSend]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        submit();
      }
    },
    [submit]
  );

  return (
    <div className="flex items-end gap-2 border-t border-slate-200 px-4 py-3">
      <label htmlFor="composer-input" className="sr-only">
        Message
      </label>
      <textarea
        id="composer-input"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a message…"
        rows={1}
        aria-label="Type a message"
        className="max-h-24 flex-1 resize-none rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-1"
      />
      <button
        type="button"
        onClick={submit}
        disabled={isSendDisabled}
        aria-label="Send message"
        className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-1 ${
          isSendDisabled
            ? "cursor-not-allowed bg-slate-100 text-slate-400"
            : "bg-slate-900 text-white hover:bg-slate-800"
        }`}
      >
        Send
      </button>
    </div>
  );
}
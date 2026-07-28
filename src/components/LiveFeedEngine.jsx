import Header from "./Header";
import StatusBanner from "./StatusBanner";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import { useLiveFeed } from "../hooks/useLiveFeed";
import { useAnalytics } from "../hooks/useAnalytics";

export default function LiveFeedEngine() {
  const { connectionStatus, messageLog, sendMessage, reconnectAttempt } = useLiveFeed();
  const { track } = useAnalytics();

  const handleSend = (rawText) => {
    const sent = sendMessage(rawText);
    if (sent) {
      track("User emitted payload", { length: sent.text.length });
    }
  };

  return (
    <div className="flex h-[600px] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <Header connectionStatus={connectionStatus} />
      <StatusBanner connectionStatus={connectionStatus} reconnectAttempt={reconnectAttempt} />
      <MessageList messages={messageLog} connectionStatus={connectionStatus} />
      <MessageInput onSend={handleSend} />
    </div>
  );
}
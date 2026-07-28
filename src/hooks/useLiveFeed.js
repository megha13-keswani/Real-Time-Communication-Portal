import { useCallback, useEffect, useRef, useState } from "react";
import { sanitizeText } from "../utils/sanitize";
import { getReconnectDelay } from "../utils/reconnect";

const WS_URL = "wss://echo.websocket.org";

export const STATUS = {
  CONNECTING: "CONNECTING",
  CONNECTED: "CONNECTED",
  DISCONNECTED: "DISCONNECTED",
};

export function useLiveFeed() {
  const [connectionStatus, setConnectionStatus] = useState(STATUS.CONNECTING);
  const [messageLog, setMessageLog] = useState([]);
  const [reconnectAttempt, setReconnectAttempt] = useState(0);

  const wsRef = useRef(null);
  const reconnectTimerRef = useRef(null);
  const isUnmountedRef = useRef(false);
  const connectRef = useRef(null);

  const scheduleReconnect = useCallback(() => {
    if (isUnmountedRef.current) return;
    setReconnectAttempt((prevAttempt) => {
      const attempt = prevAttempt + 1;
      const delay = getReconnectDelay(attempt);
      clearTimeout(reconnectTimerRef.current);
      reconnectTimerRef.current = setTimeout(() => {
        connectRef.current?.();
      }, delay);
      return attempt;
    });
  }, []);

  const connect = useCallback(() => {
    if (isUnmountedRef.current) return;
    setConnectionStatus((prev) => (prev === STATUS.CONNECTED ? prev : STATUS.CONNECTING));

    let socket;
    try {
      socket = new WebSocket(WS_URL);
    } catch {
      scheduleReconnect();
      return;
    }
    wsRef.current = socket;

    socket.onopen = () => {
      if (isUnmountedRef.current) return;
      setReconnectAttempt(0);
      setConnectionStatus(STATUS.CONNECTED);
    };

    socket.onmessage = (event) => {
      if (isUnmountedRef.current) return;
      let text = event.data;
      try {
        const parsed = JSON.parse(event.data);
        if (parsed && typeof parsed === "object" && "text" in parsed) {
          text = parsed.text;
        }
      } catch {
        // plain text payload from the echo server, use as-is
      }

      setMessageLog((prev) => [
        ...prev,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          text: sanitizeText(String(text)),
          origin: "remote",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    };

    socket.onerror = () => {
      if (isUnmountedRef.current) return;
      setConnectionStatus(STATUS.DISCONNECTED);
    };

    socket.onclose = () => {
      if (isUnmountedRef.current) return;
      setConnectionStatus(STATUS.DISCONNECTED);
      scheduleReconnect();
    };
  }, [scheduleReconnect]);

  useEffect(() => {
    connectRef.current = connect;
  }, [connect]);

  useEffect(() => {
    isUnmountedRef.current = false;
    connect();

    return () => {
      isUnmountedRef.current = true;
      clearTimeout(reconnectTimerRef.current);
      if (wsRef.current) {
        wsRef.current.onopen = null;
        wsRef.current.onmessage = null;
        wsRef.current.onerror = null;
        wsRef.current.onclose = null;
        wsRef.current.close();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sendMessage = useCallback((rawText) => {
    const clean = sanitizeText(rawText);
    if (!clean) return null;

    const outgoing = {
      id: `${Date.now()}-local`,
      text: clean,
      origin: "local",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessageLog((prev) => [...prev, outgoing]);

    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(clean);
    }

    return outgoing;
  }, []);

  return {
    connectionStatus,
    messageLog,
    sendMessage,
    reconnectAttempt,
  };
}
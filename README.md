Real-Time Communication Portal

Ticket: ENG-149204 | Priority: P0 | Epic: Core Infrastructure Overhaul & Real-Time Sync

A React-based real-time messaging interface built to replace fragmented email/SMS handoffs between dispatch and floor staff with a live, persistent WebSocket connection.

 Live Demo

[Add your Vercel deployment link here once deployed]

Features

- **Real-time messaging** over a persistent WebSocket connection
- **Automatic reconnection** with exponential backoff (1s → 2s → 4s, capped at 10s) if the connection drops
- **Graceful degradation** — no crashes on network failure, dropouts, or slow connections
- **Empty state & loading indicators** for a polished first-load and no-activity experience
- **Accessibility** — role="log" with aria-live="polite" so screen readers announce new messages, full keyboard navigation, ARIA labels on all interactive elements
- **XSS-safe input handling** — all message text is sanitized before render; no dangerouslySetInnerHTML used anywhere
- **Simulated analytics telemetry** via a custom useAnalytics() hook

Tech Stack

- React 18 (functional components + hooks)
- Native WebSocket API
- Tailwind CSS
- Vite

 Project Structure

src/
  components/
    LiveFeedEngine.jsx   - Main container, composes the UI
    Header.jsx           - Title + connection status badge
    StatusBanner.jsx      - Reconnect / connecting banner
    MessageList.jsx       - Feed rendering, auto-scroll, empty/loading states
    MessageInput.jsx      - Composer with validation
    EmptyState.jsx
    Loader.jsx
  hooks/
    useLiveFeed.js        - WebSocket lifecycle, reconnection, message state
    useAnalytics.js        - Telemetry simulation
  utils/
    sanitize.js            - XSS-safe text sanitization
    reconnect.js            - Exponential backoff calculator

 Running Locally

npm install
npm run dev

Then open http://localhost:5173

 Notes for Reviewers

- Connects to a public WebSocket echo server (wss://echo.websocket.org) for this POC, per the ticket's mock-endpoint requirement.
- Reconnection logic was tested against a real network failure (DNS-blocked environment), confirming it retries gracefully without crashing.
- npm run lint passes with 0 errors, 0 warnings.
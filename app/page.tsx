"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X, ArrowRight, MessageSquare, RotateCcw } from "lucide-react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  source_url?: string;
  source_title?: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "";

const EXAMPLES = [
  "What is the expense ratio of HDFC Mid Cap Fund?",
  "What is the lock-in period for ELSS funds?",
  "How do I download a capital gains statement?",
];

export default function Page() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isColdStart, setIsColdStart] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [panelOpen, setPanelOpen] = useState(true);
  const [lastFailedMessage, setLastFailedMessage] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);

  const today = new Date().toISOString().split("T")[0];

  // Auto-scroll on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  // Cold start indicator: switch loading message after 5s
  useEffect(() => {
    if (loading) {
      const t = setTimeout(() => setIsColdStart(true), 5000);
      return () => clearTimeout(t);
    } else {
      setIsColdStart(false);
    }
  }, [loading]);

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setError(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 90000);

    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text.trim() }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!res.ok) {
        throw new Error(`Backend returned ${res.status}`);
      }

      const data = await res.json();

      const assistantMsg: Message = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: data.answer ?? "No response received.",
        source_url: data.source_url,
        source_title: data.source_title,
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setLastFailedMessage(null);
    } catch (err) {
      clearTimeout(timeoutId);
      setError(
        err instanceof Error && err.name === "AbortError"
          ? "The assistant took too long to respond. Please try again."
          : "Something went wrong. Please try again."
      );
      setLastFailedMessage(text.trim());
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  function retry() {
    if (lastFailedMessage) {
      sendMessage(lastFailedMessage);
    }
  }

  return (
    <main className="relative min-h-screen bg-white overflow-hidden">
      {/* ===== LEFT ZONE — Groww-inspired backdrop (decorative) ===== */}
      <div
        className={`min-h-screen flex flex-col ${
          panelOpen ? "md:pr-[480px]" : ""
        }`}
        aria-hidden="true"
      >
        {/* Top nav */}
        <nav className="flex items-center justify-between px-8 py-5 md:px-12">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-groww-green inline-block" />
            <span className="text-2xl font-bold text-ink tracking-tight">
              Groww
            </span>
          </div>

          <div className="hidden md:flex items-center gap-10 text-[15px] text-muted">
            <span>Stocks</span>
            <span>F&amp;O</span>
            <span>Mutual Funds</span>
            <span>More</span>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-2 bg-page-soft border border-border-subtle rounded-pill px-4 py-2 w-56">
              <Search className="w-4 h-4 text-muted" strokeWidth={2} />
              <span className="text-[13px] text-muted">Search Groww</span>
            </div>
            <button className="bg-groww-green text-white px-5 py-2 rounded-lg font-medium text-[14px]">
              Sign in
            </button>
          </div>
        </nav>

        {/* Hero */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center -mt-12">
          <h1 className="text-[40px] md:text-hero font-bold text-ink leading-[1.05]">
            Build wealth,
            <br />
            SIP by SIP.
          </h1>
          <p className="mt-6 text-[18px] text-muted">
            Invest in Direct Mutual Funds.
          </p>
          <button className="mt-10 bg-groww-green text-white px-8 py-3 rounded-lg font-semibold text-[15px]">
            Get started
          </button>

          {/* Fake dashboard preview */}
          <div className="mt-16 w-full max-w-2xl bg-page-soft border border-border-subtle rounded-xl overflow-hidden shadow-sm">
            <div className="flex items-center gap-1.5 px-4 py-3 bg-white border-b border-border-subtle">
              <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <span className="w-3 h-3 rounded-full bg-[#28C840]" />
            </div>
            <div className="p-6 space-y-3">
              <div className="h-3 w-1/3 bg-border-subtle rounded" />
              <div className="h-8 w-2/3 bg-groww-green-soft rounded" />
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="h-16 bg-white border border-border-subtle rounded-lg" />
                <div className="h-16 bg-white border border-border-subtle rounded-lg" />
                <div className="h-16 bg-white border border-border-subtle rounded-lg" />
              </div>
            </div>
          </div>
        </div>

        {/* N avatar bottom-left */}
        <div className="fixed bottom-6 left-6 w-10 h-10 rounded-full bg-ink text-white flex items-center justify-center font-semibold text-sm">
          N
        </div>
      </div>

      {/* ===== Reopen FAB (when panel closed) ===== */}
      {!panelOpen && (
        <button
          onClick={() => setPanelOpen(true)}
          aria-label="Open Mutual Fund FAQ"
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-groww-green text-white shadow-panel flex items-center justify-center hover:bg-groww-green-dark transition-colors"
        >
          <MessageSquare className="w-6 h-6" strokeWidth={2} />
        </button>
      )}

      {/* ===== RIGHT ZONE — Chatbot panel ===== */}
      {panelOpen && (
        <aside
          className="fixed top-0 right-0 h-screen w-full md:w-[480px] bg-white shadow-panel flex flex-col z-10 animate-fade-in"
          role="complementary"
          aria-label="Mutual Fund FAQ chatbot"
        >
          {/* Header */}
          <div className="px-6 pt-6 pb-4 border-b border-border-subtle">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-[18px] font-bold text-ink">
                  Mutual Fund FAQ
                </h2>
                <p className="text-[13px] text-muted mt-0.5">
                  Facts-only. No investment advice.
                </p>
              </div>
              <button
                onClick={() => setPanelOpen(false)}
                aria-label="Close panel"
                className="text-muted hover:text-ink transition-colors p-1 -mt-1 -mr-1"
              >
                <X className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto chat-scroll">
            {messages.length === 0 ? (
              <WelcomeChips onPick={sendMessage} />
            ) : (
              <div className="px-6 py-5 space-y-7">
                {messages.map((m) =>
                  m.role === "user" ? (
                    <UserMessage key={m.id} text={m.content} />
                  ) : (
                    <AssistantMessage
                      key={m.id}
                      message={m}
                      today={today}
                    />
                  )
                )}
                {loading && <LoadingIndicator isColdStart={isColdStart} />}
                {error && <ErrorBlock message={error} onRetry={retry} />}
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="px-6 py-5 border-t border-border-subtle"
          >
            <div className="flex items-center gap-2 bg-white border border-border-subtle rounded-pill px-5 py-3 focus-within:border-groww-green focus-within:ring-2 focus-within:ring-groww-green-soft transition-all">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Search for mutual fund facts"
                disabled={loading}
                className="flex-1 bg-transparent outline-none text-[15px] text-ink placeholder:text-muted disabled:opacity-50"
                aria-label="Ask a mutual fund question"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Submit question"
                className="text-muted hover:text-groww-green disabled:opacity-40 transition-colors"
              >
                <Search className="w-5 h-5" strokeWidth={2.2} />
              </button>
            </div>
          </form>
        </aside>
      )}
    </main>
  );
}

/* ---------- Subcomponents ---------- */

function WelcomeChips({ onPick }: { onPick: (q: string) => void }) {
  return (
    <div className="px-6 py-6 space-y-3">
      <p className="text-[13px] text-muted mb-4">
        Try one of these questions:
      </p>
      {EXAMPLES.map((q) => (
        <button
          key={q}
          onClick={() => onPick(q)}
          className="block w-full text-left text-[15px] text-groww-green font-medium hover:text-groww-green-dark border-b border-border-subtle pb-3 last:border-b-0 transition-colors"
        >
          {q}
        </button>
      ))}
    </div>
  );
}

function UserMessage({ text }: { text: string }) {
  return (
    <div className="animate-fade-in">
      <p className="text-[15px] text-groww-green font-medium border-b border-border-subtle pb-3">
        {text}
      </p>
    </div>
  );
}

function AssistantMessage({
  message,
  today,
}: {
  message: Message;
  today: string;
}) {
  return (
    <div className="animate-fade-in space-y-3">
      <p className="text-[15px] leading-relaxed text-ink whitespace-pre-wrap">
        {message.content}
      </p>
      {message.source_url && (
        <div className="space-y-1">
          <a
            href={message.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[14px] text-link-blue font-medium hover:underline"
          >
            View source <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
          </a>
          <p className="text-[12px] text-muted">
            Last updated from sources: {today}
          </p>
        </div>
      )}
    </div>
  );
}

function LoadingIndicator({ isColdStart }: { isColdStart: boolean }) {
  return (
    <div className="space-y-2 animate-fade-in">
      <div className="flex items-center gap-1.5">
        <span className="text-[14px] text-muted">Thinking</span>
        <span className="inline-flex gap-0.5">
          <span className="w-1 h-1 bg-muted rounded-full animate-dot-1" />
          <span className="w-1 h-1 bg-muted rounded-full animate-dot-2" />
          <span className="w-1 h-1 bg-muted rounded-full animate-dot-3" />
        </span>
      </div>
      {isColdStart && (
        <p className="text-[12px] text-muted leading-relaxed">
          Waking up the assistant... this can take up to a minute on first load.
        </p>
      )}
    </div>
  );
}

function ErrorBlock({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="bg-page-soft border border-border-subtle rounded-lg p-4 animate-fade-in">
      <p className="text-[14px] text-ink mb-3">{message}</p>
      <button
        onClick={onRetry}
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-groww-green hover:text-groww-green-dark"
      >
        <RotateCcw className="w-3.5 h-3.5" strokeWidth={2.5} />
        Try again
      </button>
    </div>
  );
}

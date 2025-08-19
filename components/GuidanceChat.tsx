"use client";

import { useState } from "react";

export default function GuidanceChat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const ask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    setAnswer(null);
    const res = await fetch("/api/guidance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    const data = await res.json();
    setAnswer(data.answer);
    setLoading(false);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={ask} className="flex items-center gap-2">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask about job search, interviews, resumes..."
          className="flex-1 rounded-lg border px-3 py-2 focus:outline-blue-600"
        />
        <button type="submit" disabled={loading} className="inline-flex items-center rounded-lg bg-indigo-600 text-white px-4 py-2 font-medium hover:bg-indigo-500 disabled:opacity-50">
          {loading ? "Sending..." : "Send"}
        </button>
      </form>

      {answer && (
        <div className="max-w-prose">
          <div className="rounded-2xl bg-indigo-50 text-indigo-900 p-4">
            <div className="text-sm whitespace-pre-wrap leading-6">{answer}</div>
          </div>
        </div>
      )}
    </div>
  );
}



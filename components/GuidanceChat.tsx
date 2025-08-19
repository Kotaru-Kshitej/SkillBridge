"use client";

import { useState } from "react";

type JobLink = {
  name: string;
  url: string;
};

type GuidanceResponse = {
  answer: string;
  jobLinks: JobLink[];
};

export default function GuidanceChat() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState<GuidanceResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const ask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    setResponse(null);
    const res = await fetch("/api/guidance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    const data = await res.json();
    setResponse(data);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <p className="text-gray-600 mb-4">
          Ask me anything about job searching, interviews, resumes, or career advice!
        </p>
      </div>

      <form onSubmit={ask} className="space-y-4">
        <div className="flex gap-2">
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask about job search, interviews, resumes..."
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
            disabled={loading}
          />
          <button 
            type="submit" 
            disabled={loading || !question.trim()} 
            className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </div>
      </form>

      {loading && (
        <div className="text-center py-4 text-gray-600">
          <span className="text-sm">Thinking...</span>
        </div>
      )}

      {response && (
        <div className="space-y-6">
          {/* Answer */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
              {response.answer}
            </div>
          </div>

          {/* Job Links */}
          {response.jobLinks && response.jobLinks.length > 0 && (
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h3 className="font-medium text-gray-900 mb-3">🔗 Job Search Links</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {response.jobLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-3 py-2 text-sm font-medium text-blue-700 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button 
              onClick={() => navigator.clipboard.writeText(response.answer)}
              className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Copy Advice
            </button>
            <button 
              onClick={() => setResponse(null)}
              className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}



"use client";

import { useState } from "react";

type ResumeRequest = {
  name: string;
  skills: string;
  job_type: string;
};

export default function ResumeForm() {
  const [form, setForm] = useState<ResumeRequest>({ name: "", skills: "", job_type: "Software Engineer" });
  const [resume, setResume] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResume(null);
    const res = await fetch("/api/resume", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setResume(data.resume ?? JSON.stringify(data));
    setLoading(false);
  };

  return (
    <div>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">Name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} required className="w-full rounded-lg border px-3 py-2 focus:outline-blue-600" placeholder="Alex Doe" />
        </div>
        <div>
          <label htmlFor="skills" className="block text-sm font-medium mb-1">Skills</label>
          <textarea id="skills" name="skills" value={form.skills} onChange={handleChange} required rows={4} className="w-full rounded-lg border px-3 py-2 focus:outline-blue-600" placeholder="JavaScript, React, Node.js" />
        </div>
        <div>
          <label htmlFor="job_type" className="block text-sm font-medium mb-1">Job Type</label>
          <select id="job_type" name="job_type" value={form.job_type} onChange={handleChange} className="w-full rounded-lg border px-3 py-2 focus:outline-blue-600">
            <option>Software Engineer</option>
            <option>Frontend Developer</option>
            <option>Backend Developer</option>
            <option>Data Analyst</option>
            <option>Product Manager</option>
          </select>
        </div>
        <button type="submit" disabled={loading} className="inline-flex items-center rounded-lg bg-emerald-600 text-white px-4 py-2 font-medium hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:opacity-50">
          {loading ? "Generating..." : "Generate Resume"}
        </button>
      </form>

      {resume && (
        <div className="mt-6 rounded-xl border bg-gray-50 p-4">
          <h3 className="font-semibold mb-2">Generated Resume</h3>
          <pre className="whitespace-pre-wrap text-sm leading-6">{resume}</pre>
        </div>
      )}
    </div>
  );
}



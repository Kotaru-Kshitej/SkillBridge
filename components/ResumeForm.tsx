"use client";

import { useState } from "react";
import ResumePreview from "./ResumePreview";

type ResumeRequest = {
  name: string;
  skills: string;
  job_type: string;
  job_description: string;
  contact: string;
  experience: string;
  education: string;
  projects: string;
};

type ResumeResponse = {
  template: string;
  ai: string | null;
  skillSuggestions: string;
  jobRecommendations: string;
  hasAI: boolean;
  needsMoreInfo?: boolean;
  missingInfo?: string[];
  message?: string;
};

export default function ResumeForm() {
  const [form, setForm] = useState<ResumeRequest>({ 
    name: "", 
    skills: "", 
    job_type: "Software Engineer",
    job_description: "",
    contact: "",
    experience: "",
    education: "",
    projects: ""
  });
  const [resumeData, setResumeData] = useState<ResumeResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResumeData(null);
    setShowPreview(false);
    const res = await fetch("/api/resume", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setResumeData(data);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={onSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Full Name *
            </label>
            <input 
              id="name" 
              name="name" 
              value={form.name} 
              onChange={handleChange} 
              required 
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              placeholder="John Doe" 
            />
          </div>
          <div>
            <label htmlFor="job_type" className="block text-sm font-medium text-gray-700 mb-2">
              Job Type *
            </label>
            <select 
              id="job_type" 
              name="job_type" 
              value={form.job_type} 
              onChange={handleChange} 
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option>Software Engineer</option>
              <option>Frontend Developer</option>
              <option>Backend Developer</option>
              <option>Full Stack Developer</option>
              <option>Data Analyst</option>
              <option>Product Manager</option>
              <option>UX Designer</option>
              <option>DevOps Engineer</option>
              <option>Data Scientist</option>
              <option>Machine Learning Engineer</option>
            </select>
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-2">
            Contact Information *
          </label>
          <textarea 
            id="contact" 
            name="contact" 
            value={form.contact} 
            onChange={handleChange} 
            required 
            rows={2} 
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none" 
            placeholder="Email: john.doe@email.com&#10;Phone: (123) 456-7890&#10;LinkedIn: linkedin.com/in/johndoe" 
          />
          <p className="text-xs text-gray-500 mt-1">Include email, phone, and LinkedIn profile</p>
        </div>
        
        {/* Skills */}
        <div>
          <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-2">
            Skills & Technologies *
          </label>
          <textarea 
            id="skills" 
            name="skills" 
            value={form.skills} 
            onChange={handleChange} 
            required 
            rows={3} 
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none" 
            placeholder="JavaScript, React, Node.js, Python, AWS, Docker, Git..." 
          />
          <p className="text-xs text-gray-500 mt-1">Separate skills with commas or new lines</p>
        </div>

        {/* Work Experience */}
        <div>
          <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
            Work Experience *
          </label>
          <textarea 
            id="experience" 
            name="experience" 
            value={form.experience} 
            onChange={handleChange} 
            required 
            rows={4} 
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none" 
            placeholder="Software Engineer | Acme Corp | 2020-2023&#10;- Developed web applications using React and Node.js&#10;- Led a team of 3 developers on a major project&#10;&#10;Junior Developer | Tech Startup | 2018-2020&#10;- Built responsive websites and mobile apps&#10;- Collaborated with designers and product managers" 
          />
          <p className="text-xs text-gray-500 mt-1">Include job titles, companies, dates, and key achievements</p>
        </div>

        {/* Education */}
        <div>
          <label htmlFor="education" className="block text-sm font-medium text-gray-700 mb-2">
            Education *
          </label>
          <textarea 
            id="education" 
            name="education" 
            value={form.education} 
            onChange={handleChange} 
            required 
            rows={3} 
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none" 
            placeholder="Bachelor of Science in Computer Science | University of California | 2018&#10;GPA: 3.8/4.0&#10;Relevant coursework: Data Structures, Algorithms, Web Development" 
          />
          <p className="text-xs text-gray-500 mt-1">Include degree, university, graduation year, and relevant coursework</p>
        </div>

        {/* Projects */}
        <div>
          <label htmlFor="projects" className="block text-sm font-medium text-gray-700 mb-2">
            Projects & Portfolio *
          </label>
          <textarea 
            id="projects" 
            name="projects" 
            value={form.projects} 
            onChange={handleChange} 
            required 
            rows={4} 
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none" 
            placeholder="E-commerce Platform | React, Node.js, MongoDB&#10;- Built full-stack e-commerce application with user authentication&#10;- Implemented payment processing with Stripe API&#10;&#10;Weather App | React, OpenWeather API&#10;- Created responsive weather application with real-time data&#10;- Deployed to Netlify with 1000+ monthly users" 
          />
          <p className="text-xs text-gray-500 mt-1">Include project names, technologies used, and key features</p>
        </div>

        {/* Job Description */}
        <div>
          <label htmlFor="job_description" className="block text-sm font-medium text-gray-700 mb-2">
            Job Description (Optional)
          </label>
          <textarea 
            id="job_description" 
            name="job_description" 
            value={form.job_description} 
            onChange={handleChange} 
            rows={4} 
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none" 
            placeholder="Paste the job description here to tailor your resume specifically to this role..." 
          />
          <p className="text-xs text-gray-500 mt-1">This helps AI generate a more targeted resume</p>
        </div>
        
        <button 
          type="submit" 
          disabled={loading} 
          className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {loading ? "Generating..." : "Generate Resume"}
        </button>
      </form>

      {/* Missing Information Alert */}
      {resumeData?.needsMoreInfo && (
        <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <h3 className="font-medium text-yellow-800 mb-2">⚠️ Additional Information Needed</h3>
          <p className="text-sm text-yellow-700 mb-3">{resumeData.message}</p>
          <ul className="list-disc list-inside text-sm text-yellow-700 space-y-1">
            {resumeData.missingInfo?.map((info, index) => (
              <li key={index}>{info}</li>
            ))}
          </ul>
        </div>
      )}

      {resumeData && !resumeData.needsMoreInfo && (
        <div className="space-y-6">
          {/* AI Suggestions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="font-medium text-gray-900 mb-2">💡 Skill Suggestions</h3>
              <p className="text-sm text-gray-700">{resumeData.skillSuggestions}</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h3 className="font-medium text-gray-900 mb-2">🎯 Job Recommendations</h3>
              <p className="text-sm text-gray-700">{resumeData.jobRecommendations}</p>
            </div>
          </div>

          {/* Resume Options */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Generated Resumes</h3>
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="px-4 py-2 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors"
              >
                {showPreview ? "Hide Preview" : "Show Preview"}
              </button>
            </div>

            {/* Template Resume */}
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">📄 Template Resume</h4>
                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
                  Basic Template
                </span>
              </div>
              <div className="bg-white rounded border p-4">
                <pre className="whitespace-pre-wrap text-sm text-gray-800">{resumeData.template}</pre>
              </div>
              <div className="mt-3 flex gap-2">
                <button 
                  onClick={() => {
                    const blob = new Blob([resumeData.template], { type: 'text/plain' });
                    const url = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `${form.name.replace(/\s+/g, '_')}_Template_Resume.txt`;
                    document.body.appendChild(a);
                    a.click();
                    window.URL.revokeObjectURL(url);
                    document.body.removeChild(a);
                  }}
                  className="px-3 py-1 text-sm text-white bg-gray-600 border border-gray-600 rounded hover:bg-gray-700 transition-colors"
                >
                  Download
                </button>
                <button 
                  onClick={() => navigator.clipboard.writeText(resumeData.template)}
                  className="px-3 py-1 text-sm text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                >
                  Copy
                </button>
              </div>
            </div>

            {/* AI Resume */}
            {resumeData.ai && (
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900">🤖 AI-Generated Resume</h4>
                  <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                    AI Powered
                  </span>
                </div>
                <div className="bg-white rounded border p-4">
                  <pre className="whitespace-pre-wrap text-sm text-gray-800">{resumeData.ai}</pre>
                </div>
                <div className="mt-3 flex gap-2">
                  <button 
                    onClick={() => {
                      const blob = new Blob([resumeData.ai!], { type: 'text/plain' });
                      const url = window.URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `${form.name.replace(/\s+/g, '_')}_AI_Resume.txt`;
                      document.body.appendChild(a);
                      a.click();
                      window.URL.revokeObjectURL(url);
                      document.body.removeChild(a);
                    }}
                    className="px-3 py-1 text-sm text-white bg-purple-600 border border-purple-600 rounded hover:bg-purple-700 transition-colors"
                  >
                    Download
                  </button>
                  <button 
                    onClick={() => navigator.clipboard.writeText(resumeData.ai!)}
                    className="px-3 py-1 text-sm text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                  >
                    Copy
                  </button>
                </div>
              </div>
            )}

            {/* Resume Preview */}
            {showPreview && resumeData.ai && (
              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <h4 className="font-medium text-gray-900 mb-4">👀 Resume Preview</h4>
                <ResumePreview content={resumeData.ai} name={form.name} />
              </div>
            )}

            {!resumeData.ai && resumeData.hasAI && (
              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm text-yellow-800">
                  ⚠️ AI resume generation failed. Only template version is available.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}



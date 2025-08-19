"use client";

import { useState } from "react";

type ResumePreviewProps = {
  content: string;
  name: string;
};

type PreviewStyle = "default" | "modern" | "classic";

export default function ResumePreview({ content, name }: ResumePreviewProps) {
  const [previewStyle, setPreviewStyle] = useState<PreviewStyle>("default");

  const formatResumeContent = (content: string, style: PreviewStyle) => {
    // Parse the content and format it based on the selected style
    const lines = content.split('\n');
    let formattedContent = '';
    let inSkills = false;
    let inExperience = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      if (!line) continue;

      if (line.toLowerCase().includes('name:')) {
        const name = line.split(':')[1]?.trim();
        if (style === "modern") {
          formattedContent += `<h1>${name}</h1>`;
        } else if (style === "classic") {
          formattedContent += `<h1>${name}</h1>`;
        } else {
          formattedContent += `<h1>${name}</h1>`;
        }
      } else if (line.toLowerCase().includes('role:') || line.toLowerCase().includes('position:')) {
        const role = line.split(':')[1]?.trim();
        if (style === "modern") {
          formattedContent += `<div class="contact-info">${role}</div>`;
        } else if (style === "classic") {
          formattedContent += `<div class="contact-info">${role}</div>`;
        } else {
          formattedContent += `<div class="contact-info">${role}</div>`;
        }
      } else if (line.toLowerCase().includes('summary:')) {
        formattedContent += `<h2>Professional Summary</h2>`;
      } else if (line.toLowerCase().includes('skills:')) {
        formattedContent += `<h2>Skills</h2>`;
        inSkills = true;
      } else if (line.toLowerCase().includes('experience:')) {
        formattedContent += `<h2>Professional Experience</h2>`;
        inExperience = true;
        inSkills = false;
      } else if (line.toLowerCase().includes('education:')) {
        formattedContent += `<h2>Education</h2>`;
        inExperience = false;
      } else if (line.toLowerCase().includes('projects:')) {
        formattedContent += `<h2>Projects</h2>`;
        inExperience = false;
      } else if (line.startsWith('-')) {
        const skill = line.substring(1).trim();
        if (inSkills && style === "modern") {
          formattedContent += `<span class="skill-tag">${skill}</span> `;
        } else {
          formattedContent += `<li>${skill}</li>`;
        }
      } else if (line.includes('|') && inExperience) {
        // Format job entries
        const parts = line.split('|').map(p => p.trim());
        if (parts.length >= 3) {
          formattedContent += `<h3><span class="job-title">${parts[0]}</span> | <span class="company">${parts[1]}</span> | <span class="date">${parts[2]}</span></h3>`;
        } else {
          formattedContent += `<h3>${line}</h3>`;
        }
      } else if (line.length > 50) {
        // Long text, likely a paragraph
        formattedContent += `<p>${line}</p>`;
      } else if (line.length > 0) {
        // Short text, likely a heading or label
        formattedContent += `<p><strong>${line}</strong></p>`;
      }
    }

    return formattedContent;
  };

  const getStyleClass = (style: PreviewStyle) => {
    switch (style) {
      case "modern":
        return "resume-modern";
      case "classic":
        return "resume-classic";
      default:
        return "resume-preview";
    }
  };

  return (
    <div className="space-y-4">
      {/* Style Selector */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setPreviewStyle("default")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            previewStyle === "default"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Default
        </button>
        <button
          onClick={() => setPreviewStyle("modern")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            previewStyle === "modern"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Modern
        </button>
        <button
          onClick={() => setPreviewStyle("classic")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            previewStyle === "classic"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Classic
        </button>
      </div>

      {/* Preview */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <div 
          className={`${getStyleClass(previewStyle)} max-w-4xl mx-auto`}
          dangerouslySetInnerHTML={{ 
            __html: formatResumeContent(content, previewStyle) 
          }}
        />
      </div>

      {/* Download Options */}
      <div className="flex gap-2">
        <button
          onClick={() => {
            const blob = new Blob([content], { type: 'text/plain' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${name.replace(/\s+/g, '_')}_${previewStyle}_Resume.txt`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
          }}
          className="px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
        >
          Download {previewStyle.charAt(0).toUpperCase() + previewStyle.slice(1)} Version
        </button>
        <button
          onClick={() => navigator.clipboard.writeText(content)}
          className="px-4 py-2 bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors"
        >
          Copy Text
        </button>
      </div>
    </div>
  );
}

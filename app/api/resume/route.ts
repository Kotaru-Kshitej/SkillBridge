import { NextResponse } from "next/server";

export const runtime = "edge";

type RequestBody = {
  name?: string;
  skills?: string;
  job_type?: string;
  job_description?: string;
  experience?: string;
  education?: string;
  contact?: string;
  projects?: string;
};

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

function identifyMissingInfo(name: string, skills: string, jobType: string, jobDescription: string, experience?: string, education?: string, contact?: string, projects?: string) {
  const missing: string[] = [];
  
  if (!contact || contact.trim() === "") {
    missing.push("Contact information (email, phone, LinkedIn)");
  }
  
  if (!experience || experience.trim() === "") {
    missing.push("Work experience (previous jobs, roles, achievements)");
  }
  
  if (!education || education.trim() === "") {
    missing.push("Education background (degree, university, graduation year)");
  }
  
  if (!projects || projects.trim() === "") {
    missing.push("Projects or portfolio work");
  }
  
  return missing;
}

async function generateResumeWithGemini(name: string, skills: string, jobType: string, jobDescription: string, experience: string, education: string, contact: string, projects: string) {
  if (!GEMINI_API_KEY) {
    throw new Error("Gemini API key not configured");
  }

  const prompt = `Create a professional resume for ${name} applying for a ${jobType} position.

Contact Information: ${contact}
Skills: ${skills}
Job Description: ${jobDescription}
Work Experience: ${experience}
Education: ${education}
Projects: ${projects}

Please create a well-structured, professional resume in PLAIN TEXT format (no markdown, no asterisks, no special formatting). Include:

1. Contact information at the top
2. A compelling professional summary (2-3 sentences)
3. Skills section with the provided skills plus relevant technical and soft skills
4. Professional experience section using the provided experience
5. Education section using the provided education
6. Projects section using the provided projects

Format the resume in clean, professional plain text with clear sections separated by line breaks. Use bullet points with dashes (-) instead of asterisks. Make it specific to the ${jobType} role and incorporate the skills and job description provided.

Return ONLY the resume text, no additional formatting or explanations.`;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!generatedText) {
      throw new Error("No content generated from Gemini API");
    }

    return generatedText;
  } catch (error) {
    console.error("Gemini API error:", error);
    throw error;
  }
}

async function getSkillSuggestions(skills: string, jobType: string) {
  if (!GEMINI_API_KEY) {
    return "API key not configured for skill suggestions";
  }

  const prompt = `Based on the current skills: ${skills} and the job type: ${jobType}, suggest 5-8 additional skills that would make this candidate more competitive for this role. 

Focus on:
1. Technical skills relevant to the job type
2. Soft skills that are valuable in this field
3. Tools and technologies commonly used in this role
4. Certifications or methodologies that would be beneficial

Return only the skill names, separated by commas.`;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "Unable to generate suggestions";
  } catch (error) {
    console.error("Skill suggestions error:", error);
    return "Unable to generate skill suggestions";
  }
}

async function getJobRecommendations(skills: string) {
  if (!GEMINI_API_KEY) {
    return "API key not configured for job recommendations";
  }

  const prompt = `Based on these skills: ${skills}, suggest 5-7 job titles/roles that would be a good fit for someone with these skills.

Consider:
1. Roles that directly use these skills
2. Related roles where these skills would be transferable
3. Entry-level to mid-level positions
4. Different industries where these skills are valuable

Return only the job titles, separated by commas.`;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "Unable to generate recommendations";
  } catch (error) {
    console.error("Job recommendations error:", error);
    return "Unable to generate job recommendations";
  }
}

export async function POST(req: Request) {
  try {
    const body: RequestBody = await req.json();
    const name = (body.name ?? "").trim();
    const skills = (body.skills ?? "").trim();
    const jobType = (body.job_type ?? "").trim();
    const jobDescription = (body.job_description ?? "").trim();
    const experience = (body.experience ?? "").trim();
    const education = (body.education ?? "").trim();
    const contact = (body.contact ?? "").trim();
    const projects = (body.projects ?? "").trim();

    if (!name || !skills || !jobType) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Check for missing information
    const missingInfo = identifyMissingInfo(name, skills, jobType, jobDescription, experience, education, contact, projects);
    
    if (missingInfo.length > 0) {
      return NextResponse.json({ 
        missingInfo,
        needsMoreInfo: true,
        message: "Please provide the following information to generate a complete resume:"
      });
    }

    // Generate template resume
    const templateResume = generateTemplateResume(name, skills, jobType);

    // Generate AI suggestions
    const skillSuggestions = await getSkillSuggestions(skills, jobType);
    const jobRecommendations = await getJobRecommendations(skills);

    // Try to generate AI resume if API key is available
    let aiResume = null;
    if (GEMINI_API_KEY) {
      try {
        aiResume = await generateResumeWithGemini(name, skills, jobType, jobDescription, experience, education, contact, projects);
      } catch (error) {
        console.error("AI resume generation failed:", error);
        aiResume = null;
      }
    }

    return NextResponse.json({ 
      template: templateResume,
      ai: aiResume,
      skillSuggestions,
      jobRecommendations,
      hasAI: !!GEMINI_API_KEY,
      needsMoreInfo: false
    });
  } catch (e) {
    console.error("Resume generation error:", e);
    return NextResponse.json({ error: "Failed to generate resume" }, { status: 500 });
  }
}

function generateTemplateResume(name: string, skills: string, jobType: string): string {
  const skillsList = skills
    .split(/[,\n]/)
    .map((s) => s.trim())
    .filter(Boolean);

  return `Name: ${name}
Role: ${jobType}

Summary:
${name} is an aspiring ${jobType} with strengths in ${skillsList.slice(0, 3).join(", ")}. Passionate about continuous learning and impact.

Skills:
- ${skillsList.join("\n- ")}

Experience:
- Project: Built sample applications demonstrating ${skillsList.slice(0, 3).join(", ")}.

Education:
- Bachelor's degree or equivalent practical experience.

Links:
- Portfolio: https://example.com/${encodeURIComponent(name.toLowerCase().replace(/\s+/g, "-"))}`;
}



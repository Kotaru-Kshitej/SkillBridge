import { NextResponse } from "next/server";

export const runtime = "edge";

type RequestBody = {
  name?: string;
  skills?: string;
  job_type?: string;
};

export async function POST(req: Request) {
  try {
    const body: RequestBody = await req.json();
    const name = (body.name ?? "").trim();
    const skills = (body.skills ?? "").trim();
    const jobType = (body.job_type ?? "").trim();

    if (!name || !skills || !jobType) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const skillsList = skills
      .split(/[,\n]/)
      .map((s) => s.trim())
      .filter(Boolean);

    const resumeText = `Name: ${name}\nRole: ${jobType}\n\nSummary:\n${name} is an aspiring ${jobType} with strengths in ${skillsList.slice(0, 3).join(
      ", "
    )}. Passionate about continuous learning and impact.\n\nSkills:\n- ${skillsList.join("\n- ")}\n\nExperience:\n- Project: Built sample applications demonstrating ${skillsList
      .slice(0, 3)
      .join(", ")}.\n\nEducation:\n- Bachelor’s degree or equivalent practical experience.\n\nLinks:\n- Portfolio: https://example.com/${encodeURIComponent(
      name.toLowerCase().replace(/\s+/g, "-")
    )}`;

    return NextResponse.json({ resume: resumeText });
  } catch (e) {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
}



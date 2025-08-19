import { NextResponse } from "next/server";

export const runtime = "edge";

type RequestBody = {
  question?: string;
};

const jobSites = {
  "resume": [
    { name: "Indeed", url: "https://www.indeed.com/jobs?q=resume+writer" },
    { name: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/" },
    { name: "Glassdoor", url: "https://www.glassdoor.com/Job/" },
    { name: "ZipRecruiter", url: "https://www.ziprecruiter.com/" }
  ],
  "interview": [
    { name: "Indeed", url: "https://www.indeed.com/jobs?q=interview+preparation" },
    { name: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/" },
    { name: "Glassdoor", url: "https://www.glassdoor.com/Job/" },
    { name: "Hired", url: "https://hired.com/" }
  ],
  "job": [
    { name: "Indeed", url: "https://www.indeed.com/" },
    { name: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/" },
    { name: "Glassdoor", url: "https://www.glassdoor.com/Job/" },
    { name: "ZipRecruiter", url: "https://www.ziprecruiter.com/" },
    { name: "Hired", url: "https://hired.com/" },
    { name: "AngelList", url: "https://angel.co/jobs" }
  ],
  "default": [
    { name: "Indeed", url: "https://www.indeed.com/" },
    { name: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/" },
    { name: "Glassdoor", url: "https://www.glassdoor.com/Job/" }
  ]
};

const canned: Array<{ keywords: string[]; steps: string[]; links?: string }> = [
  {
    keywords: ["resume", "cv"],
    steps: [
      "Start with a clear header: name, email, location, LinkedIn/GitHub.",
      "Write a 2-3 sentence summary tailored to the role.",
      "List experience with quantified impact using bullet points.",
      "Add relevant projects and technologies.",
      "Keep it to 1 page for < 10 yrs experience; 2 pages max otherwise.",
      "Use action verbs and specific metrics when possible.",
      "Include keywords from the job description."
    ],
    links: "resume"
  },
  {
    keywords: ["interview", "prepare", "phone", "onsite"],
    steps: [
      "Review the job description and align your stories.",
      "Practice 4-6 STAR stories (Situation, Task, Action, Result).",
      "Brush up fundamentals: data structures, system design, basics.",
      "Run 2-3 mock interviews and get feedback.",
      "Prepare questions about team, roadmap, and success metrics.",
      "Research the company culture and recent news.",
      "Prepare your 'tell me about yourself' story."
    ],
    links: "interview"
  },
  {
    keywords: ["job", "search", "apply"],
    steps: [
      "Target 10-15 companies; tailor resume for each.",
      "Ask for referrals; personalize your message.",
      "Batch applications and track in a spreadsheet.",
      "Follow up 5-7 days after applying.",
      "Iterate weekly based on response rates.",
      "Use LinkedIn to connect with hiring managers.",
      "Attend industry events and meetups."
    ],
    links: "job"
  },
  {
    keywords: ["salary", "negotiate", "compensation"],
    steps: [
      "Research market rates using Glassdoor, Levels.fyi, and LinkedIn.",
      "Know your minimum acceptable salary before negotiations.",
      "Focus on total compensation, not just base salary.",
      "Practice your negotiation script with a friend.",
      "Be prepared to walk away if the offer doesn't meet your needs.",
      "Consider equity, benefits, and growth opportunities.",
      "Ask for time to consider the offer if needed."
    ],
    links: "job"
  },
  {
    keywords: ["career", "growth", "advancement"],
    steps: [
      "Set clear 1-year and 3-year career goals.",
      "Identify skills gaps and create a learning plan.",
      "Seek mentorship from senior colleagues.",
      "Take on stretch assignments and new responsibilities.",
      "Build your professional network both internally and externally.",
      "Document your achievements and impact regularly.",
      "Consider lateral moves for skill development."
    ],
    links: "default"
  }
];

function chooseAnswer(q: string): { steps: string; links: string } {
  const lower = q.toLowerCase();
  for (const item of canned) {
    if (item.keywords.some((k) => lower.includes(k))) {
      const steps = item.steps.map((s, i) => `${i + 1}. ${s}`).join("\n");
      const links = item.links || "default";
      return { steps, links };
    }
  }
  
  const defaultSteps = [
    "1. Clarify your goal (role, company size, domain).",
    "2. Map your current strengths and gaps.",
    "3. Create a 2-week sprint plan to close the biggest gap.",
    "4. Apply, gather feedback, and iterate.",
    "5. Keep momentum: show up daily for small wins.",
    "6. Build your professional network.",
    "7. Stay updated with industry trends."
  ].join("\n");
  
  return { steps: defaultSteps, links: "default" };
}

export async function POST(req: Request) {
  try {
    const body: RequestBody = await req.json();
    const question = (body.question ?? "").trim();
    if (!question) {
      return NextResponse.json({ error: "Missing 'question'" }, { status: 400 });
    }
    
    const { steps, links } = chooseAnswer(question);
    const jobLinks = jobSites[links as keyof typeof jobSites] || jobSites.default;
    
    return NextResponse.json({ 
      answer: steps,
      jobLinks
    });
  } catch (e) {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
}



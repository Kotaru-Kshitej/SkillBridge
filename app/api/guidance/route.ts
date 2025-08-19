import { NextResponse } from "next/server";

export const runtime = "edge";

type RequestBody = {
  question?: string;
};

const canned: Array<{ keywords: string[]; steps: string[] }> = [
  {
    keywords: ["resume", "cv"],
    steps: [
      "Start with a clear header: name, email, location, LinkedIn/GitHub.",
      "Write a 2-3 sentence summary tailored to the role.",
      "List experience with quantified impact using bullet points.",
      "Add relevant projects and technologies.",
      "Keep it to 1 page for < 10 yrs experience; 2 pages max otherwise.",
    ],
  },
  {
    keywords: ["interview", "prepare", "phone", "onsite"],
    steps: [
      "Review the job description and align your stories.",
      "Practice 4-6 STAR stories (Situation, Task, Action, Result).",
      "Brush up fundamentals: data structures, system design, basics.",
      "Run 2-3 mock interviews and get feedback.",
      "Prepare questions about team, roadmap, and success metrics.",
    ],
  },
  {
    keywords: ["job", "search", "apply"],
    steps: [
      "Target 10-15 companies; tailor resume for each.",
      "Ask for referrals; personalize your message.",
      "Batch applications and track in a spreadsheet.",
      "Follow up 5-7 days after applying.",
      "Iterate weekly based on response rates.",
    ],
  },
];

function chooseAnswer(q: string): string {
  const lower = q.toLowerCase();
  for (const item of canned) {
    if (item.keywords.some((k) => lower.includes(k))) {
      return item.steps.map((s, i) => `${i + 1}. ${s}`).join("\n");
    }
  }
  return [
    "1. Clarify your goal (role, company size, domain).",
    "2. Map your current strengths and gaps.",
    "3. Create a 2-week sprint plan to close the biggest gap.",
    "4. Apply, gather feedback, and iterate.",
    "5. Keep momentum: show up daily for small wins.",
  ].join("\n");
}

export async function POST(req: Request) {
  try {
    const body: RequestBody = await req.json();
    const question = (body.question ?? "").trim();
    if (!question) {
      return NextResponse.json({ error: "Missing 'question'" }, { status: 400 });
    }
    const answer = chooseAnswer(question);
    return NextResponse.json({ answer });
  } catch (e) {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
}



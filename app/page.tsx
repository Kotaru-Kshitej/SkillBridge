import AuthButtons from "@/components/AuthButtons";
import GuidanceChat from "@/components/GuidanceChat";
import ResumeForm from "@/components/ResumeForm";

export default function HomePage() {
  return (
    <main className="space-y-8">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">SkillBridge</h1>
        <AuthButtons />
      </header>

      <section aria-labelledby="resume-generator" className="bg-white rounded-xl shadow-sm border p-6">
        <h2 id="resume-generator" className="text-xl font-semibold mb-4">Generate a Resume</h2>
        <ResumeForm />
      </section>

      <section aria-labelledby="job-guidance" className="bg-white rounded-xl shadow-sm border p-6">
        <h2 id="job-guidance" className="text-xl font-semibold mb-4">Job Guidance</h2>
        <GuidanceChat />
      </section>
    </main>
  );
}



"use client"

const SKILLS = [
  { category: "Languages", items: ["Python", "JavaScript", "C++"] },
  { category: "Web", items: ["HTML", "CSS", "Bootstrap", "Tailwind CSS", "React"] },
  { category: "Databases", items: ["SQL", "MongoDB", "MySQL", "SQLite"] },
  {
    category: "AI & GenAI",
    items: ["LangChain", "CrewAI", "RAG", "LLMs", "n8n", "Gradio", "Flask API", "REST API", "Vector Embeddings", "Multi-Agent AI"],
  },
  { category: "Tools", items: ["Git", "GitHub", "VS Code", "Streamlit", "Hugging Face Spaces"] },
]

const PROJECTS = [
  { title: "ZyroHR Assistant", desc: "AI-powered HR help desk using a full RAG pipeline; deployed live on Streamlit Cloud.", tags: ["Python", "RAG", "LLMs", "Streamlit"] },
  { title: "Multi-Agent Game Builder", desc: "3-agent AI system (Designer, Developer, QA) that autonomously builds playable 2D games with CrewAI + Gemini.", tags: ["Python", "CrewAI", "Gemini API", "Pygame"] },
  { title: "Tweet Sentiment RAG Pipeline", desc: "Context-aware sentiment analysis that retrieves background context before classifying.", tags: ["Python", "RAG", "NLP"] },
  { title: "Semantic Search RAG Pipeline", desc: "Document intelligence system that searches large collections by meaning, not keywords.", tags: ["Python", "Vector DB", "LLMs"] },
  { title: "AI Product Image Generator", desc: "Gradio web app that generates studio-quality product images from a text description.", tags: ["Python", "Gradio", "Generative AI"] },
]

const CERTS = [
  "Prompt Engineering",
  "Introduction to Natural Language Processing",
  "OpenAI GPT-3 for Developers",
  "Introduction to OpenAI GPT Models",
  "Introduction to Robotic Process Automation",
  "Generative Models for Developers",
  "Generative AI Unleashing",
  "Deep Learning for Developers",
  "Introduction to Data Science",
  "Computer Vision 101",
  "Introduction to Artificial Intelligence",
  "Agile Scrum in Practice",
]

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-secondary/40 py-10 font-sans print:bg-white print:py-0">
      <div className="mx-auto max-w-3xl px-4 print:px-0">
        <div className="mb-6 flex items-center justify-between print:hidden">
          <a href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            &larr; Back to portfolio
          </a>
          <button
            onClick={() => window.print()}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Print / Save as PDF
          </button>
        </div>

        <article className="rounded-xl border border-border bg-card p-8 text-card-foreground shadow-sm print:rounded-none print:border-0 print:p-0 print:shadow-none">
          <header className="border-b border-border pb-6">
            <h1 className="font-heading text-3xl font-semibold tracking-tight">Talish Anand</h1>
            <p className="mt-1 text-lg text-primary">Software Developer · AI Builder</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span>Rajasthan, India</span>
              <span>talishanand@gmail.com</span>
              <span>github.com/talishanand</span>
            </div>
          </header>

          <section className="mt-6">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-muted-foreground">Summary</h2>
            <p className="mt-2 leading-relaxed text-foreground/90">
              First-year B.Tech Software Engineering student at Vivekananda Global University (VGU), Jaipur, upskilling at
              NIAT. I build LLM-powered apps, RAG pipelines, and multi-agent systems — 5 shipped AI projects, 12 industry
              certifications, and 100+ coding problems solved. Looking for an internship to apply this to real problems.
            </p>
          </section>

          <section className="mt-6">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-muted-foreground">Education</h2>
            <div className="mt-2 space-y-2 text-sm text-foreground/90">
              <div>
                <p className="font-medium">Vivekananda Global University (VGU), Jaipur</p>
                <p className="text-muted-foreground">B.Tech in Software Engineering</p>
              </div>
              <div>
                <p className="font-medium">NIAT (NxtWave of Innovation in Advanced Technologies)</p>
                <p className="text-muted-foreground">Upskilling in AI &amp; Full-Stack Development</p>
              </div>
            </div>
          </section>

          <section className="mt-6">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-muted-foreground">Skills</h2>
            <dl className="mt-2 space-y-1.5">
              {SKILLS.map((group) => (
                <div key={group.category} className="flex gap-2 text-sm">
                  <dt className="w-28 shrink-0 font-medium">{group.category}</dt>
                  <dd className="text-foreground/90">{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-6">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-muted-foreground">Projects</h2>
            <div className="mt-2 space-y-4">
              {PROJECTS.map((project) => (
                <div key={project.title}>
                  <h3 className="font-medium">{project.title}</h3>
                  <p className="text-sm leading-relaxed text-foreground/90">{project.desc}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{project.tags.join(" · ")}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Certifications
            </h2>
            <ul className="mt-2 grid grid-cols-1 gap-1 text-sm text-foreground/90 sm:grid-cols-2">
              {CERTS.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  )
}

import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  CloudDownload,
  FolderTree,
  Brain,
  TrendingUp,
  Blocks,
  LayoutGrid,
  Database,
  TestTube2,
  GitBranch,
  Cloud,
  HardDrive,
  Sparkles,
  ArrowRight,
  BookOpen,
} from "lucide-react";

const features = [
  {
    icon: CloudDownload,
    title: "Drive Sync",
    description:
      "Auto-sync your Google Drive study materials. PDFs, docs, and notes — always up to date.",
    accent: "bg-amber-100 text-amber-700",
  },
  {
    icon: FolderTree,
    title: "Smart Organization",
    description:
      "Organize materials by topic, course, or concept. SQLite-powered metadata keeps everything findable.",
    accent: "bg-teal-50 text-teal-600",
  },
  {
    icon: Brain,
    title: "AI Study Tools",
    description:
      "Generate flashcards, summaries, and quizzes. GraphRAG connects concepts across all your materials.",
    accent: "bg-amber-100 text-amber-700",
  },
  {
    icon: TrendingUp,
    title: "Progress Tracking",
    description:
      "Track what you've studied, when, and how well. Visualize your learning journey over time.",
    accent: "bg-teal-50 text-teal-600",
  },
];

const phases = [
  {
    number: 1,
    title: "Foundations",
    tech: "Git, GitHub, CLI",
    icon: Blocks,
    status: "current" as const,
  },
  {
    number: 2,
    title: "UI & Components",
    tech: "React, Tailwind, shadcn",
    icon: LayoutGrid,
    status: "upcoming" as const,
  },
  {
    number: 3,
    title: "Data Layer",
    tech: "SQLite, Drizzle ORM",
    icon: Database,
    status: "upcoming" as const,
  },
  {
    number: 4,
    title: "Testing",
    tech: "Playwright, E2E",
    icon: TestTube2,
    status: "upcoming" as const,
  },
  {
    number: 5,
    title: "CI/CD Pipeline",
    tech: "GitHub Actions",
    icon: GitBranch,
    status: "upcoming" as const,
  },
  {
    number: 6,
    title: "Claude Code Cloud",
    tech: "AI in CI/CD",
    icon: Cloud,
    status: "upcoming" as const,
  },
  {
    number: 7,
    title: "Drive Sync",
    tech: "OAuth, Google APIs",
    icon: HardDrive,
    status: "upcoming" as const,
  },
  {
    number: 8,
    title: "AI Study Tools",
    tech: "Claude API, GraphRAG",
    icon: Sparkles,
    status: "upcoming" as const,
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-stone-50 grain-overlay">
      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12 lg:px-20">
        <div className="flex items-center gap-2.5">
          <BookOpen className="h-6 w-6 text-amber-600" strokeWidth={1.75} />
          <span className="font-serif text-xl font-medium tracking-tight text-stone-900">
            StudySync
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="text-stone-500 hover:text-stone-900"
        >
          GitHub
        </Button>
      </nav>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 pt-16 pb-24 md:px-12 md:pt-28 md:pb-32">
        <div className="animate-fade-up">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-amber-600">
            Your Learning Companion
          </p>
          <h1 className="font-serif text-5xl leading-[1.1] font-light tracking-tight text-stone-900 md:text-7xl">
            Study smarter,
            <br />
            not <em className="font-serif italic text-amber-600">harder.</em>
          </h1>
          <p
            className="mt-6 max-w-lg text-lg leading-relaxed text-stone-500 animate-fade-up"
            style={{ animationDelay: "100ms" }}
          >
            Auto-sync your Google Drive materials, organize everything with
            smart tracking, and learn with AI-powered tools that connect concepts
            across your entire library.
          </p>
          <div
            className="mt-10 flex flex-col gap-3 sm:flex-row animate-fade-up"
            style={{ animationDelay: "200ms" }}
          >
            <Button
              size="lg"
              className="bg-amber-600 text-white hover:bg-amber-700 shadow-lg shadow-amber-600/20"
            >
              Get Started
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-stone-300 text-stone-700 hover:bg-stone-100"
            >
              View Roadmap
            </Button>
          </div>
        </div>

        {/* Decorative element */}
        <div
          className="absolute -right-12 top-20 hidden h-48 w-48 rounded-full bg-amber-100/60 blur-3xl md:block"
          aria-hidden="true"
        />
        <div
          className="absolute -left-8 bottom-12 hidden h-32 w-32 rounded-full bg-teal-50/80 blur-2xl md:block"
          aria-hidden="true"
        />
      </section>

      {/* Divider */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 md:px-12">
        <div className="h-px bg-gradient-to-r from-transparent via-stone-300 to-transparent" />
      </div>

      {/* Features */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 py-24 md:px-12 md:py-32">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-stone-400">
            What you get
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light tracking-tight text-stone-900 md:text-4xl">
            Core Features
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((feature, i) => (
            <Card
              key={feature.title}
              className="animate-fade-up border-stone-200/80 bg-white/70 backdrop-blur-sm transition-all duration-300 hover:border-stone-300 hover:shadow-md"
              style={{ animationDelay: `${i * 100 + 100}ms` }}
            >
              <CardHeader>
                <div
                  className={`mb-1 flex h-10 w-10 items-center justify-center rounded-lg ${feature.accent}`}
                >
                  <feature.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <CardTitle className="text-stone-900">
                  {feature.title}
                </CardTitle>
                <CardDescription className="text-stone-500 leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 md:px-12">
        <div className="h-px bg-gradient-to-r from-transparent via-stone-300 to-transparent" />
      </div>

      {/* Roadmap */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 py-24 md:px-12 md:py-32">
        <div className="mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-stone-400">
            The journey
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light tracking-tight text-stone-900 md:text-4xl">
            8 Phases of Learning
          </h2>
          <p className="mt-3 max-w-lg text-stone-500">
            Each phase introduces new technologies. Real features, real code,
            real learning.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-5 top-0 bottom-0 w-px bg-stone-200 md:left-6"
            aria-hidden="true"
          />

          <div className="space-y-1">
            {phases.map((phase, i) => (
              <div
                key={phase.number}
                className="animate-fade-up relative flex items-start gap-5 rounded-xl px-0 py-4 transition-colors md:gap-6 md:px-2"
                style={{ animationDelay: `${i * 80 + 100}ms` }}
              >
                {/* Node */}
                <div
                  className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 md:h-12 md:w-12 ${
                    phase.status === "current"
                      ? "border-amber-500 bg-amber-50 text-amber-600"
                      : "border-stone-200 bg-white text-stone-400"
                  }`}
                >
                  <phase.icon className="h-4 w-4 md:h-5 md:w-5" strokeWidth={1.75} />
                </div>

                {/* Content */}
                <div className="flex-1 pt-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-stone-400">
                      {String(phase.number).padStart(2, "0")}
                    </span>
                    <h3 className="font-medium text-stone-900">
                      {phase.title}
                    </h3>
                    {phase.status === "current" && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-amber-700">
                        In Progress
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-stone-400">{phase.tech}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 pb-32 md:px-12">
        <div className="rounded-2xl border border-stone-200 bg-white/60 p-10 text-center backdrop-blur-sm md:p-16">
          <h2 className="font-serif text-3xl font-light tracking-tight text-stone-900 md:text-4xl">
            Ready to start{" "}
            <em className="font-serif italic text-amber-600">learning?</em>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-stone-500">
            StudySync is being built in the open — one phase at a time. Follow
            along and learn modern development from scratch.
          </p>
          <Button
            size="lg"
            className="mt-8 bg-amber-600 text-white hover:bg-amber-700 shadow-lg shadow-amber-600/20"
          >
            Get Started
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-stone-200 bg-white/40 px-6 py-8 backdrop-blur-sm md:px-12">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <BookOpen
              className="h-4 w-4 text-stone-400"
              strokeWidth={1.75}
            />
            <span className="font-serif text-sm text-stone-500">
              StudySync
            </span>
          </div>
          <p className="font-mono text-xs text-stone-400">
            Built with Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}

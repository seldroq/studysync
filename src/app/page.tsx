import Link from "next/link";
import {
  ArrowRight,
  Atom,
  BookOpen,
  Brain,
  ChevronRight,
  Eye,
  Lightbulb,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { experiments } from "@/lib/mechanics/experiments";

const useTips = [
  {
    icon: Eye,
    title: "Scrub the diagram",
    body: "Each experiment has a 4–5 step SVG walkthrough. Hit play, or step manually to see how forces, supports, and reactions appear one at a time.",
  },
  {
    icon: Lightbulb,
    title: "Read the watch-outs",
    body: "Every viva trap from the lab manuals is flagged in amber — these are the exact spots examiners poke at.",
  },
  {
    icon: Brain,
    title: "Drill the Q&A",
    body: "Open the viva accordion and quiz yourself. Memory hooks turn ‘what's the formula?’ into a one-line phrase you'll never forget.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-stone-50">
      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12 lg:px-20">
        <div className="flex items-center gap-2.5">
          <Atom className="h-6 w-6 text-amber-600" strokeWidth={1.75} />
          <span className="font-serif text-xl font-medium tracking-tight text-stone-900">
            ME-107 Viva Prep
          </span>
        </div>
        <a
          href="#experiments"
          className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500 hover:text-stone-900"
        >
          Experiments
        </a>
      </nav>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 pt-12 pb-16 md:px-12 md:pt-20 md:pb-24">
        <div className="animate-fade-up">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-amber-600">
            Engineering Mechanics · NUST · ME-107
          </p>
          <h1 className="font-serif text-5xl leading-[1.1] font-light tracking-tight text-stone-900 md:text-7xl">
            Make every formula
            <br />
            <em className="font-serif italic text-amber-600">stick.</em>
          </h1>
          <p
            className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-500 animate-fade-up"
            style={{ animationDelay: "100ms" }}
          >
            Seven lab experiments, broken down into bite-sized step-wise diagrams,
            crisp formulas, viva traps, mnemonics, and a Q&A drill — built so the
            material lodges in long-term memory before the viva.
          </p>
          <div
            className="mt-10 flex flex-col gap-3 sm:flex-row animate-fade-up"
            style={{ animationDelay: "200ms" }}
          >
            <Button
              asChild
              size="lg"
              className="bg-amber-600 text-white hover:bg-amber-700 shadow-lg shadow-amber-600/20"
            >
              <a href="#experiments">
                Start with Experiment 1
                <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-stone-300 text-stone-700 hover:bg-stone-100"
            >
              <Link href="/mechanics/friction">Jump to Friction →</Link>
            </Button>
          </div>
        </div>

        <div
          className="absolute -right-12 top-20 hidden h-48 w-48 rounded-full bg-amber-100/60 blur-3xl md:block"
          aria-hidden="true"
        />
        <div
          className="absolute -left-8 bottom-12 hidden h-32 w-32 rounded-full bg-teal-50/80 blur-2xl md:block"
          aria-hidden="true"
        />
      </section>

      {/* How to use */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 pb-12 md:px-12 md:pb-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {useTips.map((tip, i) => (
            <div
              key={tip.title}
              className="animate-fade-up rounded-xl border border-stone-200 bg-white/70 p-5 backdrop-blur-sm"
              style={{ animationDelay: `${i * 100 + 200}ms` }}
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-stone-100 text-stone-700">
                <tip.icon className="h-4 w-4" strokeWidth={1.75} />
              </div>
              <h3 className="text-sm font-medium text-stone-900">{tip.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-stone-500">
                {tip.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-12">
        <div className="h-px bg-gradient-to-r from-transparent via-stone-300 to-transparent" />
      </div>

      {/* Experiment grid */}
      <section
        id="experiments"
        className="relative z-10 mx-auto max-w-5xl px-6 py-20 md:px-12 md:py-28"
      >
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-stone-400">
            The seven experiments
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light tracking-tight text-stone-900 md:text-4xl">
            Pick a topic to drill
          </h2>
          <p className="mt-3 max-w-xl text-stone-500">
            Each card opens an interactive walkthrough — diagram, formulas,
            watch-outs, mnemonics, sample data, and viva Q&amp;A.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {experiments.map((e, i) => (
            <Link
              key={e.slug}
              href={`/mechanics/${e.slug}`}
              className="group block animate-fade-up"
              style={{ animationDelay: `${i * 70 + 100}ms` }}
            >
              <Card className="h-full border-stone-200/80 bg-white/70 backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-amber-300 group-hover:shadow-lg group-hover:shadow-amber-100/50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-amber-100 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-700">
                      Experiment {e.number}
                    </span>
                    <ChevronRight className="h-4 w-4 text-stone-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-amber-600" />
                  </div>
                  <CardTitle className="mt-3 font-serif text-2xl font-medium tracking-tight text-stone-900">
                    {e.title}
                  </CardTitle>
                  <CardDescription className="mt-2 leading-relaxed text-stone-500">
                    {e.oneLiner}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-stone-100 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-stone-500">
                      {e.steps.length} steps
                    </span>
                    <span className="rounded-full bg-stone-100 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-stone-500">
                      {e.formulas.length} formulas
                    </span>
                    <span className="rounded-full bg-stone-100 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-stone-500">
                      {e.vivaQA.length} viva Q
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-stone-200 bg-white/40 px-6 py-8 backdrop-blur-sm md:px-12">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-stone-400" strokeWidth={1.75} />
            <span className="font-serif text-sm text-stone-500">
              ME-107 · Section A · Group-1
            </span>
          </div>
          <p className="font-mono text-xs text-stone-400">
            Built with Next.js, KaTeX, Tailwind &amp; hand-drawn SVG
          </p>
        </div>
      </footer>
    </div>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  ChevronLeft,
  ChevronRight,
  ListChecks,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { BlockEq } from "@/components/mechanics/Equation";
import { MemoryHook } from "@/components/mechanics/MemoryHook";
import { StepwiseDiagram } from "@/components/mechanics/StepwiseDiagram";
import { VivaQA } from "@/components/mechanics/VivaQA";
import { WatchOutCallout } from "@/components/mechanics/WatchOutCallout";
import {
  experiments,
  getExperiment,
  getNeighbors,
} from "@/lib/mechanics/experiments";

type RouteParams = { slug: string };

export function generateStaticParams() {
  return experiments.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exp = getExperiment(slug);
  if (!exp) return { title: "Not found" };
  return {
    title: `${exp.title} — ME-107 Viva Prep`,
    description: exp.oneLiner,
  };
}

export default async function ExperimentPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  const exp = getExperiment(slug);
  if (!exp) notFound();
  const { prev, next } = getNeighbors(slug);

  return (
    <div className="relative min-h-screen bg-stone-50">
      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between border-b border-stone-200/60 bg-white/40 px-6 py-4 backdrop-blur-sm md:px-12 lg:px-20">
        <Link href="/" className="flex items-center gap-2.5">
          <Atom className="h-5 w-5 text-amber-600" strokeWidth={1.75} />
          <span className="font-serif text-lg font-medium tracking-tight text-stone-900">
            ME-107 Viva Prep
          </span>
        </Link>
        <Button asChild variant="ghost" size="sm">
          <Link href="/" className="text-stone-500 hover:text-stone-900">
            <ArrowLeft className="mr-1 h-4 w-4" />
            All experiments
          </Link>
        </Button>
      </nav>

      {/* Header */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 pt-12 pb-8 md:px-12 md:pt-16 md:pb-10">
        <div className="animate-fade-up">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-amber-600">
            Experiment {exp.number}
          </p>
          <h1 className="font-serif text-4xl leading-[1.1] font-light tracking-tight text-stone-900 md:text-6xl">
            {exp.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-500">
            {exp.oneLiner}
          </p>
        </div>
      </section>

      {/* Big idea */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 pb-12 md:px-12">
        <div className="rounded-2xl border-l-4 border-amber-500 bg-amber-50/40 p-6 md:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-700">
            The big idea
          </p>
          <p className="mt-3 font-serif text-lg leading-relaxed text-stone-800 md:text-xl">
            {exp.bigIdea}
          </p>
        </div>
      </section>

      {/* Step-wise diagram */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 pb-16 md:px-12">
        <SectionHeader
          eyebrow="Visual walkthrough"
          title="Step through the experiment"
          subtitle="Use the play button or click the dots to jump around. Each step adds a new layer — vectors, components, equations — so you can see the analysis build up."
        />
        <StepwiseDiagram slug={exp.slug} captions={exp.steps} />
      </section>

      {/* Formulas */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 pb-16 md:px-12">
        <SectionHeader
          eyebrow="Equations"
          title="Formulas you must know"
          subtitle="Cold-recall these. The viva opens with one of them, every time."
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {exp.formulas.map((f, i) => (
            <div
              key={i}
              className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm"
            >
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-stone-500">
                {f.label}
              </p>
              <BlockEq tex={f.tex} />
            </div>
          ))}
        </div>
      </section>

      {/* Methodology */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 pb-16 md:px-12">
        <SectionHeader
          eyebrow="Methodology"
          title="What you actually do in the lab"
          icon={ListChecks}
        />
        <ol className="space-y-3">
          {exp.steps.map((s, i) => (
            <li
              key={i}
              className="flex gap-4 rounded-xl border border-stone-200 bg-white/60 p-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100 font-mono text-sm font-medium text-amber-700">
                {i + 1}
              </span>
              <p className="pt-1 text-stone-700 leading-relaxed">{s}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Watch-outs */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 pb-16 md:px-12">
        <SectionHeader
          eyebrow="Viva traps"
          title="Watch out for these"
          subtitle="The exact mistakes the report and your examiner will catch."
          icon={TriangleAlert}
        />
        <div className="space-y-3">
          {exp.watchOuts.map((w, i) => (
            <WatchOutCallout key={i} title={w.title} body={w.body} />
          ))}
        </div>
      </section>

      {/* Mnemonics */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 pb-16 md:px-12">
        <SectionHeader
          eyebrow="Memory hooks"
          title="One-liners that lock the idea in"
          icon={Sparkles}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {exp.mnemonics.map((m, i) => (
            <MemoryHook key={i} hook={m.hook} explain={m.explain} />
          ))}
        </div>
      </section>

      {/* Sample data */}
      {exp.sampleData && (
        <section className="relative z-10 mx-auto max-w-4xl px-6 pb-16 md:px-12">
          <SectionHeader
            eyebrow="Worked example"
            title="A sample row from the report"
            subtitle="Real numbers from the lab so the formulas have weight."
          />
          <div className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
            <div className="border-b border-stone-200 bg-stone-50/60 px-5 py-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                {exp.sampleData.caption}
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-stone-50/40 text-stone-600">
                  <tr>
                    {exp.sampleData.headers.map((h) => (
                      <th
                        key={h}
                        className="border-b border-stone-200 px-5 py-2.5 text-left font-medium"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {exp.sampleData.rows.map((row, ri) => (
                    <tr
                      key={ri}
                      className="border-b border-stone-100 last:border-b-0"
                    >
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className="px-5 py-2.5 text-stone-700 font-mono text-[13px]"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Viva Q&A */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 pb-20 md:px-12">
        <SectionHeader
          eyebrow="Self-test"
          title="Viva Q&A"
          subtitle="Click each question, try to answer aloud, then expand to check yourself."
        />
        <VivaQA items={exp.vivaQA} />
      </section>

      {/* Prev/Next nav */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 pb-20 md:px-12">
        <div className="grid gap-3 sm:grid-cols-2">
          {prev ? (
            <Link
              href={`/mechanics/${prev.slug}`}
              className="group rounded-xl border border-stone-200 bg-white/60 p-4 transition hover:-translate-x-0.5 hover:border-stone-300 hover:bg-white"
            >
              <p className="flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-stone-400">
                <ChevronLeft className="h-3 w-3" />
                Previous · {prev.number}
              </p>
              <p className="mt-1 font-serif text-base text-stone-800 group-hover:text-amber-700">
                {prev.title}
              </p>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/mechanics/${next.slug}`}
              className="group rounded-xl border border-stone-200 bg-white/60 p-4 text-right transition hover:translate-x-0.5 hover:border-stone-300 hover:bg-white"
            >
              <p className="flex items-center justify-end gap-1 font-mono text-[11px] uppercase tracking-wider text-stone-400">
                Next · {next.number}
                <ChevronRight className="h-3 w-3" />
              </p>
              <p className="mt-1 font-serif text-base text-stone-800 group-hover:text-amber-700">
                {next.title}
              </p>
            </Link>
          ) : (
            <Link
              href="/"
              className="group rounded-xl border border-stone-200 bg-white/60 p-4 text-right transition hover:translate-x-0.5 hover:border-stone-300 hover:bg-white"
            >
              <p className="flex items-center justify-end gap-1 font-mono text-[11px] uppercase tracking-wider text-stone-400">
                Back to all
                <ArrowRight className="h-3 w-3" />
              </p>
              <p className="mt-1 font-serif text-base text-stone-800 group-hover:text-amber-700">
                Hub
              </p>
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-stone-200 bg-white/40 px-6 py-8 backdrop-blur-sm md:px-12">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link
            href="/"
            className="font-mono text-xs uppercase tracking-[0.2em] text-stone-400 hover:text-stone-700"
          >
            ← All experiments
          </Link>
          <p className="font-mono text-xs text-stone-400">
            Experiment {exp.number} of 07
          </p>
        </div>
      </footer>
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  icon: Icon,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}) {
  return (
    <div className="mb-5">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-stone-400">
        {eyebrow}
      </p>
      <h2 className="mt-1 flex items-center gap-2 font-serif text-2xl font-light tracking-tight text-stone-900 md:text-3xl">
        {Icon && (
          <Icon className="h-5 w-5 text-stone-400" strokeWidth={1.75} />
        )}
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-stone-500 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

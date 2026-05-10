import { Sparkles } from "lucide-react";

type Props = {
  hook: string;
  explain: string;
};

export function MemoryHook({ hook, explain }: Props) {
  return (
    <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-5">
      <div className="flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-teal-700" strokeWidth={1.75} />
        <span className="font-mono text-[11px] uppercase tracking-wider text-teal-700">
          Memory hook
        </span>
      </div>
      <p className="mt-2 font-serif text-lg italic leading-snug text-teal-900">
        {hook}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-teal-900/80">
        {explain}
      </p>
    </div>
  );
}

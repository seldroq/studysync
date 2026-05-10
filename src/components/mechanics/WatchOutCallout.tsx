import { TriangleAlert } from "lucide-react";

type Props = {
  title: string;
  body: string;
};

export function WatchOutCallout({ title, body }: Props) {
  return (
    <div className="flex gap-4 rounded-xl border border-amber-200 bg-amber-50/60 p-5">
      <div className="mt-0.5 shrink-0">
        <TriangleAlert
          className="h-5 w-5 text-amber-600"
          strokeWidth={1.75}
        />
      </div>
      <div>
        <h4 className="font-medium text-amber-900">{title}</h4>
        <p className="mt-1 text-sm leading-relaxed text-amber-900/80">{body}</p>
      </div>
    </div>
  );
}

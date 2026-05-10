"use client";

import { BlockMath, InlineMath } from "react-katex";

export function BlockEq({ tex }: { tex: string }) {
  return (
    <div className="overflow-x-auto py-1">
      <BlockMath math={tex} />
    </div>
  );
}

export function InlineEq({ tex }: { tex: string }) {
  return <InlineMath math={tex} />;
}

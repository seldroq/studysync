export type DiagramProps = {
  frameIndex: number;
};

export type Formula = {
  label: string;
  tex: string;
};

export type WatchOut = {
  title: string;
  body: string;
};

export type Mnemonic = {
  hook: string;
  explain: string;
};

export type VivaQuestion = {
  q: string;
  a: string;
};

export type SampleData = {
  caption: string;
  headers: string[];
  rows: (string | number)[][];
};

export type Experiment = {
  slug: string;
  number: string;
  title: string;
  oneLiner: string;
  bigIdea: string;
  formulas: Formula[];
  steps: string[];
  watchOuts: WatchOut[];
  mnemonics: Mnemonic[];
  vivaQA: VivaQuestion[];
  sampleData?: SampleData;
};

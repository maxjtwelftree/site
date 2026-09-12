export interface Publication {
  title: string;
  /** Venue, or review status when it isn't placed yet. */
  venue: string;
  /** Co-first author. Rendered as a trailing asterisk. */
  coFirst?: boolean;
  /** Set once a PDF or arXiv link exists; until then the row reads "soon". */
  href?: string;
}

export const publications: Publication[] = [
  {
    title: "CHUNDER: Enabling Million-Token Qwen3 Serving on AMD ROCm",
    venue: "EMNLP 2026 Industry Track",
    coFirst: true,
  },
  {
    title:
      "OpenDC-Infer-LC: Benchmarking Production-Valid Long-Context and RAG LLM Serving",
    venue: "EMNLP 2026 Industry Track",
    coFirst: true,
  },
  {
    title:
      "Voice of Australian-AI: Learning Australian Assistant Voice Without Caricature",
    venue: "EMNLP 2026 Industry Track",
    coFirst: true,
  },
  {
    title:
      "Where Muon's Advantage Lives: Small-Scale Causal Localization of an Optimizer's Effect on Learned Features",
    venue: "MOSS @ COLM 2026",
  },
  {
    title:
      "When Should DiLoCo Synchronize? Calibrated Workload-Aware Scheduling for Co-Located Training and Serving",
    venue: "Under review",
  },
];

/**
 * Scenarios for the "Make the Call" section.
 *
 * Every situation, option and outcome here comes from work that is documented
 * and published on this site — the MSc thesis, the econometrics paper and the
 * L'Oréal hackathon. Nothing is dramatised and no outcome is invented, because
 * the whole point of the exercise is that the reveal is verifiable: each
 * scenario links to the artefact it came from.
 *
 * The tempting wrong answers are deliberately the ones most analysts actually
 * reach for. A quiz where the right answer is obvious teaches the visitor
 * nothing about the person who wrote it.
 */

export interface ScenarioOption {
  /** Shown on the button. Kept to a single clause so options scan quickly. */
  label: string;
  /** What happens if the visitor picks this. Honest about why it appeals. */
  consequence: string;
  /** True for the option actually taken. Exactly one per scenario. */
  chosen: boolean;
}

export interface Scenario {
  id: string;
  context: string;
  situation: string;
  question: string;
  options: ScenarioOption[];
  /** The reveal: what was actually done, and what it produced. */
  outcome: string;
  lesson: string;
  source: { label: string; href: string };
}

export const scenarios: Scenario[] = [
  {
    id: "null-result",
    context: "MSc thesis · Kedge Business School",
    situation:
      "You set out to predict which players spend money in games. Five public datasets, more than 50,000 players. You build a logistic regression baseline, then benchmark thirteen classifiers against it with cross-validation and class-imbalance handling. Every single one lands at chance — ROC AUC between 0.48 and 0.52. No feature clears significance. Your submission deadline is real.",
    question: "What do you do next?",
    options: [
      {
        label: "Tune harder — more estimators, deeper search, better hyperparameters",
        consequence:
          "You spend a week and the numbers do not move. Thirteen algorithms with different inductive biases all landing at chance is not a tuning problem — that pattern means the features carry no signal. Tuning was the comfortable option, not the diagnostic one.",
        chosen: false,
      },
      {
        label: "Engineer thirty new features and report whichever survives",
        consequence:
          "Something will clear p < 0.05 eventually — that is what happens when you run thirty tests at a 5% threshold. You would have written up noise and called it a finding, and nobody reviewing it could easily tell.",
        chosen: false,
      },
      {
        label: "Find a subgroup where the effect is significant and write about that",
        consequence:
          "The classic escape hatch. Slice by platform, age band or region and one cell will look significant. It would have passed, and it would have been a fabrication with error bars attached.",
        chosen: false,
      },
      {
        label: "Test whether the pipeline works at all, on data where the signal is known to exist",
        consequence:
          "This is the move. If the pipeline is broken it will fail on known-good data; if it is sound it will succeed there and fail only where the data is thin. That single distinction is what separates a null result from an incompetent one.",
        chosen: true,
      },
    ],
    outcome:
      "I ran the identical pipeline against two genuine game-level catalogues. It reached 0.95 ROC AUC and recovered the freemium signal from store descriptions alone via NLP, without being told which games were free-to-play. Same code, same methods, opposite result — which proved the signal was missing from the public player data, not from the phenomenon. The structure was there all along: a revenue Gini of 0.87, with the top 1% of payers generating 39% of revenue.",
    lesson:
      "A null result plus a control is a stronger claim than a tuned classifier. Without the control it is just a failure; with it, it is evidence about the data.",
    source: {
      label: "Read the thesis write-up",
      href: "/writing/null-result-in-game-spending/",
    },
  },
  {
    id: "carbon-budget",
    context: "L'Oréal hackathon · five-person team",
    situation:
      "Multi-label classification of skin conditions from 6,240 beauty product descriptions. Unusually, the brief scores three things — F1, CO₂ emissions, and model size. The labels are messy: some conditions are stated outright in the marketing copy, others have to be inferred from ingredients and claims.",
    question: "How do you approach the modelling?",
    options: [
      {
        label: "Fine-tune the largest transformer that fits the time budget",
        consequence:
          "It scores well on F1 and badly on everything else the brief actually asked for. This is what optimising for the metric you are used to looks like when the brief has changed underneath you.",
        chosen: false,
      },
      {
        label: "Split the labels into stated and inferred, and give each its own model",
        consequence:
          "Correct. Stated conditions are an extraction problem; inferred ones are a prediction problem. Training one model on both means it divides capacity between two different tasks and does neither cleanly.",
        chosen: true,
      },
      {
        label: "Ensemble everything and average the predictions",
        consequence:
          "Multiplies the compute cost across every member — the single worst thing to do when emissions are in the scoring function. It also buries which part of the problem is actually hard.",
        chosen: false,
      },
      {
        label: "Use only the cheapest model to win the carbon score",
        consequence:
          "Optimising one constraint to the exclusion of the others. You would never have discovered the trade-off curve, which turned out to be the interesting result.",
        chosen: false,
      },
    ],
    outcome:
      "Splitting the labels did more for our scores than any tuning. Then we built both ends of the spectrum to see the curve: a fine-tuned Longformer at 0.688 micro-F1, 113.8 g CO₂ and 3.5 hours on a T4, against a TF-IDF and LightGBM pipeline at 0.638 micro-F1 — 0.77 on the stated labels — for 0.05 g and minutes on CPU. Roughly 93% of the performance for about one two-thousandth of the carbon. We presented it at L'Oréal headquarters in Paris.",
    lesson:
      "The last 7% of accuracy cost three orders of magnitude more emissions than the first 93%. Put cost in the objective function before you start, not after you ship.",
    source: {
      label: "Read the full breakdown",
      href: "/writing/loreal-carbon-tradeoff/",
    },
  },
  {
    id: "unwelcome-result",
    context: "Econometrics paper · The American University in Cairo",
    situation:
      "You are testing whether renewable energy adoption drives economic growth across seven countries, 1990–2023. You expect a positive coefficient. Every estimator you try returns a negative one: under 2SLS, a one-unit rise in the renewable share is associated with a 1.44 percentage point reduction in GDP per capita growth, p = 0.029. The result cuts against the policy direction you personally support.",
    question: "What goes in the paper?",
    options: [
      {
        label: "Report the specification that comes closest to the expected sign",
        consequence:
          "Specification shopping. Undetectable by a reader, and the single biggest reason published empirical work fails to replicate.",
        chosen: false,
      },
      {
        label: "Swap the dependent variable for one that behaves better",
        consequence:
          "Same problem wearing a different hat. Changing the outcome until the answer improves is choosing the conclusion first.",
        chosen: false,
      },
      {
        label: "Publish the negative result, then work out what it actually licenses",
        consequence:
          "The harder and more useful path. A robust coefficient you dislike is still information — the work is in bounding what it does and does not support.",
        chosen: true,
      },
      {
        label: "Drop the finding and reframe the paper as descriptive",
        consequence:
          "Quietly discards the most informative thing you found. Nobody would have noticed, which is exactly the problem.",
        chosen: false,
      },
    ],
    outcome:
      "I ran it through panel OLS, robust OLS after a White test, maximum likelihood, fixed effects with year dummies, Newey–West, random effects after a Hausman test, and 2SLS with a lag instrument validated by Cragg–Donald. The sign never flipped. So the paper reports it — and states plainly that it is a short-run growth result that says nothing about welfare or avoided climate damages, and that anyone citing it to argue for slowing decarbonisation is misreading it. Gross capital formation was the one consistently significant positive channel, which points at sequencing: efficiency first, grid integration ahead of capacity, workforce training in parallel.",
    lesson:
      "The paper, the Stata do-file and the raw dataset are all published, so the result can be replicated — or refuted. That is the point.",
    source: {
      label: "Read the paper write-up",
      href: "/writing/renewable-energy-growth/",
    },
  },
];

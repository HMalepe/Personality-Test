import { Energy } from "./questions";

export interface EnergyInfo {
  key: Energy;
  name: string;
  hex: string;
  tagline: string;
  description: string;
  inLove: string;
}

export const energies: Record<Energy, EnergyInfo> = {
  ember: {
    key: "ember",
    name: "Ember",
    hex: "#C4623E",
    tagline: "Direct, decisive, built for motion",
    description:
      "You move first and explain later. Ambiguity frustrates you more than conflict does — you'd rather have the hard conversation now than let it drift. At your best you're the person who actually makes things happen.",
    inLove:
      "In a relationship, you show love through action — following through, making plans, solving problems. You need a partner who can meet your directness without reading it as coldness.",
  },
  amber: {
    key: "amber",
    name: "Amber",
    hex: "#D1A054",
    tagline: "Warm, expressive, people-first",
    description:
      "You bring energy into a room without trying to. Fun isn't a distraction for you — it's how you connect. You feel things loudly and recover from setbacks fast.",
    inLove:
      "In a relationship, you show love through enthusiasm and presence — you want shared experiences, openness, and a partner who won't shut your energy down.",
  },
  sage: {
    key: "sage",
    name: "Sage",
    hex: "#5B7A5E",
    tagline: "Steady, attuned, quietly devoted",
    description:
      "You notice what people need before they ask. Harmony matters more to you than being right, which means you sometimes carry more than your share. Trust, with you, is built slowly and kept carefully.",
    inLove:
      "In a relationship, you show love through consistency and care — small, unasked-for gestures. You need a partner who checks in on you as often as you check in on them.",
  },
  slate: {
    key: "slate",
    name: "Slate",
    hex: "#5C7AA6",
    tagline: "Thoughtful, precise, deep rather than fast",
    description:
      "You need to understand something before you trust it — including your own feelings. You're not slow, you're careful. Given space to think, your read on people and situations is usually right.",
    inLove:
      "In a relationship, you show love through reliability and depth — you're in it for real once you're in. You need a partner who gives you room to process instead of demanding an answer on the spot.",
  },
};

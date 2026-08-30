export type Energy = "ember" | "amber" | "sage" | "slate";
export type Letter = "a" | "b" | "c" | "d";

export interface Question {
  id: number;
  prompt: string;
  options: { letter: Letter; text: string; energy: Energy }[];
}

// Each question is answered twice: which option is MOST like you, and which
// is LEAST like you (from the remaining three). This forced-choice, ipsative
// format is the same one real DISC instruments use — see data/methodology.ts.

// a = Ember (Fiery Red)   b = Amber (Sunshine Yellow)
// c = Sage (Earth Green)  d = Slate (Cool Blue)

export const questions: Question[] = [
  {
    id: 1,
    prompt: "You walk into a party where you only know one person. What actually happens?",
    options: [
      { letter: "a", text: "You find something to do — help host, refill drinks, anything active", energy: "ember" },
      { letter: "b", text: "You're talking to three new people within ten minutes", energy: "amber" },
      { letter: "c", text: "You stay near your one person and let the room come to you", energy: "sage" },
      { letter: "d", text: "You scan the room, get a read on it, then pick who to approach", energy: "slate" },
    ],
  },
  {
    id: 2,
    prompt: "Someone you're close to is venting about a problem that has an obvious fix. You...",
    options: [
      { letter: "a", text: "Tell them the fix — gently, but you say it", energy: "ember" },
      { letter: "b", text: "Cheer them up first, the fix can wait", energy: "amber" },
      { letter: "c", text: "Just listen — they'll ask if they want advice", energy: "sage" },
      { letter: "d", text: "Ask questions until you understand why they haven't already fixed it", energy: "slate" },
    ],
  },
  {
    id: 3,
    prompt: "A free Saturday with absolutely nothing planned. What do you actually do with it?",
    options: [
      { letter: "a", text: "Turn it into a mission — a project, a workout goal, something to finish", energy: "ember" },
      { letter: "b", text: "Call people, see what's happening, follow the fun", energy: "amber" },
      { letter: "c", text: "Slow morning, maybe see one close friend, nothing that drains you", energy: "sage" },
      { letter: "d", text: "Alone time — a book, a hobby, your own headspace", energy: "slate" },
    ],
  },
  {
    id: 4,
    prompt: "You've been wronged by someone you trust. What's your real first move?",
    options: [
      { letter: "a", text: "Say something immediately — you don't sit on it", energy: "ember" },
      { letter: "b", text: "Vent to someone else first to get it out of your system", energy: "amber" },
      { letter: "c", text: "Go quiet — you need to protect the relationship more than win the point", energy: "sage" },
      { letter: "d", text: "Replay it a few times before deciding if it's even worth raising", energy: "slate" },
    ],
  },
  {
    id: 5,
    prompt: "How do you actually make big decisions — not how you wish you did?",
    options: [
      { letter: "a", text: "Fast. You trust your gut and move", energy: "ember" },
      { letter: "b", text: "By how it feels — if it excites you, that's the answer", energy: "amber" },
      { letter: "c", text: "You think about who it affects before you think about what you want", energy: "sage" },
      { letter: "d", text: "You need the full picture first — pros, cons, worst case", energy: "slate" },
    ],
  },
  {
    id: 6,
    prompt: "A friend cancels on you last-minute with a thin excuse. Your honest reaction?",
    options: [
      { letter: "a", text: "Mild annoyance — you reschedule and move on", energy: "ember" },
      { letter: "b", text: "You're disappointed for about five minutes, then you're fine", energy: "amber" },
      { letter: "c", text: "It stings more than you'd admit out loud", energy: "sage" },
      { letter: "d", text: "You quietly note it — patterns matter more to you than one event", energy: "slate" },
    ],
  },
  {
    id: 7,
    prompt: "People who know you well would say your defining trait is...",
    options: [
      { letter: "a", text: "You get things done", energy: "ember" },
      { letter: "b", text: "You bring the energy into any room", energy: "amber" },
      { letter: "c", text: "You're the one people trust with the real stuff", energy: "sage" },
      { letter: "d", text: "You notice things other people miss", energy: "slate" },
    ],
  },
  {
    id: 8,
    prompt: "You're given critical feedback on something you worked hard on. What lands well?",
    options: [
      { letter: "a", text: "Just say it straight — don't cushion it", energy: "ember" },
      { letter: "b", text: "Lead with what worked before what didn't", energy: "amber" },
      { letter: "c", text: "Say it kindly — the delivery matters as much as the content", energy: "sage" },
      { letter: "d", text: "Explain the reasoning — you want to understand the 'why'", energy: "slate" },
    ],
  },
  {
    id: 9,
    prompt: "In a group project or plan gone slightly sideways, you naturally end up...",
    options: [
      { letter: "a", text: "Taking charge, whether or not that was the plan", energy: "ember" },
      { letter: "b", text: "Keeping morale up while everyone figures it out", energy: "amber" },
      { letter: "c", text: "Making sure nobody's being left out or steamrolled", energy: "sage" },
      { letter: "d", text: "Quietly working out what actually went wrong", energy: "slate" },
    ],
  },
  {
    id: 10,
    prompt: "What does rest actually look like for you?",
    options: [
      { letter: "a", text: "Rest is boring — you recharge by doing, not stopping", energy: "ember" },
      { letter: "b", text: "Being around people who make you laugh", energy: "amber" },
      { letter: "c", text: "A quiet, safe space with someone you love", energy: "sage" },
      { letter: "d", text: "Complete solitude — no input, no requests", energy: "slate" },
    ],
  },
  {
    id: 11,
    prompt: "Someone asks 'what do you want to do tonight?' Be honest about your reaction.",
    options: [
      { letter: "a", text: "You already have an answer — decisiveness isn't hard for you", energy: "ember" },
      { letter: "b", text: "'Anything, let's just go' — the plan matters less than the fun", energy: "amber" },
      { letter: "c", text: "'Whatever you want' — genuinely, their happiness matters more to you", energy: "sage" },
      { letter: "d", text: "You need a minute — you're weighing a few options properly", energy: "slate" },
    ],
  },
  {
    id: 12,
    prompt: "When you're wrong about something, what actually happens internally?",
    options: [
      { letter: "a", text: "You admit it fast and move on — dwelling wastes time", energy: "ember" },
      { letter: "b", text: "You laugh it off, a little embarrassed, then forget about it", energy: "amber" },
      { letter: "c", text: "You feel it — you worry about how it affected the other person", energy: "sage" },
      { letter: "d", text: "You want to understand exactly where your reasoning broke down", energy: "slate" },
    ],
  },
  {
    id: 13,
    prompt: "Your text messages, honestly, tend to be...",
    options: [
      { letter: "a", text: "Short. You say the thing and move on", energy: "ember" },
      { letter: "b", text: "Long, expressive, probably too many emojis", energy: "amber" },
      { letter: "c", text: "Warm — you check in on people without being asked", energy: "sage" },
      { letter: "d", text: "Precise — you reread before you send", energy: "slate" },
    ],
  },
  {
    id: 14,
    prompt: "What's more uncomfortable for you: conflict, or silence?",
    options: [
      { letter: "a", text: "Neither really bothers you — you'd rather have the conflict and be done", energy: "ember" },
      { letter: "b", text: "Silence — you fill it instinctively", energy: "amber" },
      { letter: "c", text: "Conflict, by a lot — you'll avoid it even at a cost to yourself", energy: "sage" },
      { letter: "d", text: "Neither — you're comfortable in your own head either way", energy: "slate" },
    ],
  },
  {
    id: 15,
    prompt: "How do you actually fall for someone — what's the real sequence?",
    options: [
      { letter: "a", text: "Fast, once you decide — you don't linger in ambiguity", energy: "ember" },
      { letter: "b", text: "Quickly and openly — you wear it on your face", energy: "amber" },
      { letter: "c", text: "Slowly, through trust built over small consistent moments", energy: "sage" },
      { letter: "d", text: "Slowly, and only once it makes logical sense too", energy: "slate" },
    ],
  },
  {
    id: 16,
    prompt: "You've just achieved something you're proud of. What do you want to do with that feeling?",
    options: [
      { letter: "a", text: "Move straight to the next goal", energy: "ember" },
      { letter: "b", text: "Tell people — celebrate it loudly", energy: "amber" },
      { letter: "c", text: "Share it quietly with the people closest to you", energy: "sage" },
      { letter: "d", text: "Sit with it privately before telling anyone", energy: "slate" },
    ],
  },
  {
    id: 17,
    prompt: "What's your actual relationship with a to-do list or plan?",
    options: [
      { letter: "a", text: "You make one and attack it — checking boxes feels good", energy: "ember" },
      { letter: "b", text: "You make one and abandon it the moment something more fun comes up", energy: "amber" },
      { letter: "c", text: "You keep one mostly for other people's sake — you'll drop it to help someone", energy: "sage" },
      { letter: "d", text: "You keep a detailed one and it genuinely stresses you to deviate from it", energy: "slate" },
    ],
  },
  {
    id: 18,
    prompt: "When a partner is stressed and shuts down instead of talking, your instinct is to...",
    options: [
      { letter: "a", text: "Push a little — ask directly what's wrong", energy: "ember" },
      { letter: "b", text: "Try to lighten the mood and coax them out of it", energy: "amber" },
      { letter: "c", text: "Give them space but stay close, quietly there", energy: "sage" },
      { letter: "d", text: "Give them full space and wait until they're ready to explain", energy: "slate" },
    ],
  },
  {
    id: 19,
    prompt: "What's a compliment that would actually mean something to you — not just sound nice?",
    options: [
      { letter: "a", text: "\"You make things happen\"", energy: "ember" },
      { letter: "b", text: "\"You make everything more fun\"", energy: "amber" },
      { letter: "c", text: "\"You make people feel safe\"", energy: "sage" },
      { letter: "d", text: "\"You always think it through properly\"", energy: "slate" },
    ],
  },
  {
    id: 20,
    prompt: "Someone new is being introduced to your friend group. What do you do?",
    options: [
      { letter: "a", text: "Take the lead in making sure they're looked after", energy: "ember" },
      { letter: "b", text: "Immediately pull them into the conversation, make them feel like one of you", energy: "amber" },
      { letter: "c", text: "Sit with them quietly so they're not overwhelmed", energy: "sage" },
      { letter: "d", text: "Watch how they fit in before deciding how much to engage", energy: "slate" },
    ],
  },
  {
    id: 21,
    prompt: "What's your honest relationship with your own emotions in the moment?",
    options: [
      { letter: "a", text: "You feel them fast and move through them fast", energy: "ember" },
      { letter: "b", text: "You feel them loudly and share them as they happen", energy: "amber" },
      { letter: "c", text: "You feel everything deeply, often more than you show", energy: "sage" },
      { letter: "d", text: "You notice them, then think about them before you name them out loud", energy: "slate" },
    ],
  },
  {
    id: 22,
    prompt: "If your partner surprised you with a spontaneous weekend trip tomorrow, your gut reaction is...",
    options: [
      { letter: "a", text: "Excited, as long as you get to help plan the itinerary", energy: "ember" },
      { letter: "b", text: "Thrilled — spontaneity is your favourite thing", energy: "amber" },
      { letter: "c", text: "Touched that they thought of it, even if you're a little nervous", energy: "sage" },
      { letter: "d", text: "A little anxious — you'd want at least a day to mentally prepare", energy: "slate" },
    ],
  },
  {
    id: 23,
    prompt: "What do you actually need most from a partner during a hard week?",
    options: [
      { letter: "a", text: "Someone who helps you solve it, not just talk about it", energy: "ember" },
      { letter: "b", text: "Someone who distracts you and keeps things light", energy: "amber" },
      { letter: "c", text: "Someone who just sits with you in it", energy: "sage" },
      { letter: "d", text: "Someone who gives you room to think it through alone first", energy: "slate" },
    ],
  },
  {
    id: 24,
    prompt: "Where do you actually hold yourself back — the honest version?",
    options: [
      { letter: "a", text: "You move so fast you don't always consider who you steamroll", energy: "ember" },
      { letter: "b", text: "You avoid anything heavy for too long", energy: "amber" },
      { letter: "c", text: "You put others first so often you lose track of your own needs", energy: "sage" },
      { letter: "d", text: "You overthink until the moment to act has passed", energy: "slate" },
    ],
  },
  {
    id: 25,
    prompt: "Last one — what do you want a partner to understand about you above everything else?",
    options: [
      { letter: "a", text: "That your directness is care, not coldness", energy: "ember" },
      { letter: "b", text: "That your energy is genuine, not performance", energy: "amber" },
      { letter: "c", text: "That your quiet doesn't mean nothing's happening — it means you're feeling a lot", energy: "sage" },
      { letter: "d", text: "That your need for space isn't distance — it's how you process", energy: "slate" },
    ],
  },
];

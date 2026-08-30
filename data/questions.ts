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
      { letter: "a", text: "Cheer them up first, the fix can wait", energy: "amber" },
      { letter: "b", text: "Just listen — they'll ask if they want advice", energy: "sage" },
      { letter: "c", text: "Ask questions until you fully understand the situation before reacting", energy: "slate" },
      { letter: "d", text: "Tell them the fix — gently, but you say it", energy: "ember" },
    ],
  },
  {
    id: 3,
    prompt: "A free Saturday with absolutely nothing planned. What do you actually do with it?",
    options: [
      { letter: "a", text: "Slow morning, maybe see one close friend, nothing that drains you", energy: "sage" },
      { letter: "b", text: "Alone time — a book, a hobby, your own headspace", energy: "slate" },
      { letter: "c", text: "Turn it into a mission — a project, a workout goal, something to finish", energy: "ember" },
      { letter: "d", text: "Call people, see what's happening, follow the fun", energy: "amber" },
    ],
  },
  {
    id: 4,
    prompt: "You've been wronged by someone you trust. What's your real first move?",
    options: [
      { letter: "a", text: "Replay it a few times before deciding if it's even worth raising", energy: "slate" },
      { letter: "b", text: "Say something immediately — you don't sit on it", energy: "ember" },
      { letter: "c", text: "Vent to someone else first to get it out of your system", energy: "amber" },
      { letter: "d", text: "Go quiet — you need to protect the relationship more than win the point", energy: "sage" },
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
      { letter: "a", text: "You're disappointed for about five minutes, then you're fine", energy: "amber" },
      { letter: "b", text: "It stings more than you'd admit out loud", energy: "sage" },
      { letter: "c", text: "You quietly note it — patterns matter more to you than one event", energy: "slate" },
      { letter: "d", text: "Mild annoyance — you reschedule and move on", energy: "ember" },
    ],
  },
  {
    id: 7,
    prompt: "People who know you well would say your defining trait is...",
    options: [
      { letter: "a", text: "You're the one people trust with the real stuff", energy: "sage" },
      { letter: "b", text: "You notice things other people miss", energy: "slate" },
      { letter: "c", text: "You get things done", energy: "ember" },
      { letter: "d", text: "You bring the energy into any room", energy: "amber" },
    ],
  },
  {
    id: 8,
    prompt: "You're given critical feedback on something you worked hard on. What lands well?",
    options: [
      { letter: "a", text: "Explain the reasoning — you want to understand the 'why'", energy: "slate" },
      { letter: "b", text: "Just say it straight — don't cushion it", energy: "ember" },
      { letter: "c", text: "Lead with what worked before what didn't", energy: "amber" },
      { letter: "d", text: "Say it kindly — the delivery matters as much as the content", energy: "sage" },
    ],
  },
  {
    id: 9,
    prompt: "In a group project or plan gone slightly sideways, you naturally end up...",
    options: [
      { letter: "a", text: "Taking charge and getting the group back on track", energy: "ember" },
      { letter: "b", text: "Keeping morale up while everyone figures it out", energy: "amber" },
      { letter: "c", text: "Making sure nobody's being left out or steamrolled", energy: "sage" },
      { letter: "d", text: "Quietly working out what actually went wrong", energy: "slate" },
    ],
  },
  {
    id: 10,
    prompt: "What does rest actually look like for you?",
    options: [
      { letter: "a", text: "Being around people who make you laugh", energy: "amber" },
      { letter: "b", text: "A quiet, safe space with someone you love", energy: "sage" },
      { letter: "c", text: "Complete solitude — no input, no requests", energy: "slate" },
      { letter: "d", text: "You recharge by doing — stopping doesn't actually rest you", energy: "ember" },
    ],
  },
  {
    id: 11,
    prompt: "Someone asks 'what do you want to do tonight?' Be honest about your reaction.",
    options: [
      { letter: "a", text: "'Whatever you want' — genuinely, their happiness matters more to you", energy: "sage" },
      { letter: "b", text: "You need a minute — you're weighing a few options properly", energy: "slate" },
      { letter: "c", text: "You already have an answer — decisiveness isn't hard for you", energy: "ember" },
      { letter: "d", text: "'Anything, let's just go' — the plan matters less than the fun", energy: "amber" },
    ],
  },
  {
    id: 12,
    prompt: "When you're wrong about something, what actually happens internally?",
    options: [
      { letter: "a", text: "You want to understand exactly where your reasoning broke down", energy: "slate" },
      { letter: "b", text: "You admit it fast and move on — dwelling wastes time", energy: "ember" },
      { letter: "c", text: "You laugh it off, a little embarrassed, then forget about it", energy: "amber" },
      { letter: "d", text: "You feel it — you worry about how it affected the other person", energy: "sage" },
    ],
  },
  {
    id: 13,
    prompt: "Your text messages, honestly, tend to be...",
    options: [
      { letter: "a", text: "Short. You say the thing and move on", energy: "ember" },
      { letter: "b", text: "Long and expressive — you'd rather over-communicate than leave something unsaid", energy: "amber" },
      { letter: "c", text: "Warm — you check in on people without being asked", energy: "sage" },
      { letter: "d", text: "Precise — you reread before you send", energy: "slate" },
    ],
  },
  {
    id: 14,
    prompt: "What's more uncomfortable for you: conflict, or silence?",
    options: [
      { letter: "a", text: "Silence — you fill it instinctively", energy: "amber" },
      { letter: "b", text: "Conflict, by a lot — you'll avoid it even at a cost to yourself", energy: "sage" },
      { letter: "c", text: "Neither — you're comfortable in your own head either way", energy: "slate" },
      { letter: "d", text: "Neither really bothers you — you'd rather have the conflict and be done", energy: "ember" },
    ],
  },
  {
    id: 15,
    prompt: "How do you actually fall for someone — what's the real sequence?",
    options: [
      { letter: "a", text: "Slowly, through trust built over small consistent moments", energy: "sage" },
      { letter: "b", text: "Slowly, and only once it makes logical sense too", energy: "slate" },
      { letter: "c", text: "Fast, once you decide — you don't linger in ambiguity", energy: "ember" },
      { letter: "d", text: "Quickly and openly — you wear it on your face", energy: "amber" },
    ],
  },
  {
    id: 16,
    prompt: "You've just achieved something you're proud of. What do you want to do with that feeling?",
    options: [
      { letter: "a", text: "Sit with it privately before telling anyone", energy: "slate" },
      { letter: "b", text: "Move straight to the next goal", energy: "ember" },
      { letter: "c", text: "Tell people — celebrate it loudly", energy: "amber" },
      { letter: "d", text: "Share it quietly with the people closest to you", energy: "sage" },
    ],
  },
  {
    id: 17,
    prompt: "What's your actual relationship with a to-do list or plan?",
    options: [
      { letter: "a", text: "You make one and attack it — checking boxes feels good", energy: "ember" },
      { letter: "b", text: "You make one, but you'll happily drop it the moment something more fun comes up", energy: "amber" },
      { letter: "c", text: "You keep one mostly for other people's sake — you'll drop it to help someone", energy: "sage" },
      { letter: "d", text: "You keep a detailed one and you follow it precisely — deviating from it needs a good reason", energy: "slate" },
    ],
  },
  {
    id: 18,
    prompt: "When a partner is stressed and shuts down instead of talking, your instinct is to...",
    options: [
      { letter: "a", text: "Try to lighten the mood and coax them out of it", energy: "amber" },
      { letter: "b", text: "Give them space but stay close, quietly there", energy: "sage" },
      { letter: "c", text: "Give them full space and wait until they're ready to explain", energy: "slate" },
      { letter: "d", text: "Push a little — ask directly what's wrong", energy: "ember" },
    ],
  },
  {
    id: 19,
    prompt: "What's a compliment that would actually mean something to you — not just sound nice?",
    options: [
      { letter: "a", text: "\"You make people feel safe\"", energy: "sage" },
      { letter: "b", text: "\"You always think it through properly\"", energy: "slate" },
      { letter: "c", text: "\"You make things happen\"", energy: "ember" },
      { letter: "d", text: "\"You make everything more fun\"", energy: "amber" },
    ],
  },
  {
    id: 20,
    prompt: "Someone new is being introduced to your friend group. What do you do?",
    options: [
      { letter: "a", text: "Watch how they fit in before deciding how much to engage", energy: "slate" },
      { letter: "b", text: "Take the lead in making sure they're looked after", energy: "ember" },
      { letter: "c", text: "Immediately pull them into the conversation, make them feel like one of you", energy: "amber" },
      { letter: "d", text: "Sit with them quietly so they're not overwhelmed", energy: "sage" },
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
      { letter: "a", text: "Thrilled — spontaneity is your favourite thing", energy: "amber" },
      { letter: "b", text: "Touched that they thought of it, even if you're a little nervous", energy: "sage" },
      { letter: "c", text: "You'd want a day's notice to get properly ready for it — then you're all in", energy: "slate" },
      { letter: "d", text: "Excited, as long as you get to help plan the itinerary", energy: "ember" },
    ],
  },
  {
    id: 23,
    prompt: "What do you actually need most from a partner during a hard week?",
    options: [
      { letter: "a", text: "Someone who just sits with you in it", energy: "sage" },
      { letter: "b", text: "Someone who gives you room to think it through alone first", energy: "slate" },
      { letter: "c", text: "Someone who helps you solve it, not just talk about it", energy: "ember" },
      { letter: "d", text: "Someone who distracts you and keeps things light", energy: "amber" },
    ],
  },
  {
    id: 24,
    prompt: "Where do you actually hold yourself back — the honest version?",
    options: [
      { letter: "a", text: "You overthink until the moment to act has passed", energy: "slate" },
      { letter: "b", text: "You move so fast you don't always consider who you steamroll", energy: "ember" },
      { letter: "c", text: "You avoid anything heavy for too long", energy: "amber" },
      { letter: "d", text: "You put others first so often you lose track of your own needs", energy: "sage" },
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

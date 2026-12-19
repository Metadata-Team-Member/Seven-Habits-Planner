export const HABIT_META = [
  {
    habit: 1,
    name: "Be Proactive",
    group: "Private Victory",
    principle: "Circle of Influence",
    why: "Put your energy into what you can directly shape rather than reacting to things outside your control.",
  },
  {
    habit: 2,
    name: "Begin with the End in Mind",
    group: "Private Victory",
    principle: "Mental Creation",
    why: "Define the exact outcome you want before acting, so every step moves toward a clear finish line.",
  },
  {
    habit: 3,
    name: "Put First Things First",
    group: "Private Victory",
    principle: "Quadrant II Focus",
    why: "Protect important preparation and high-value work before urgent noise crowds out your calendar.",
  },
  {
    habit: 4,
    name: "Think Win-Win",
    group: "Public Victory",
    principle: "Mutual Benefit",
    why: "Look for arrangements that genuinely serve the other side's goals as well as yours, building lasting trust.",
  },
  {
    habit: 5,
    name: "Seek First to Understand, Then to Be Understood",
    group: "Public Victory",
    principle: "Diagnose Before Prescribing",
    why: "Listen to understand constraints and perspectives first — people open up once they feel genuinely heard.",
  },
  {
    habit: 6,
    name: "Synergize",
    group: "Public Victory",
    principle: "Third Alternative",
    why: "Treat differences as a resource to co-create an option stronger than what either side walked in with.",
  },
  {
    habit: 7,
    name: "Sharpen the Saw",
    group: "Renewal",
    principle: "P/PC Balance",
    why: "Protect your capacity to keep performing well — capture clear follow-ups, leave breathing room, and reflect.",
  },
];

export const QUADRANT_META = {
  Q1: {
    id: "Q1",
    label: "Quadrant I · Urgent & Important",
    tagline: "Necessity — pressing deadlines and immediate issues to stabilise first.",
  },
  Q2: {
    id: "Q2",
    label: "Quadrant II · Important, Not Urgent",
    tagline: "Effectiveness — planning, preparation, relationships, and prevention.",
  },
  Q3: {
    id: "Q3",
    label: "Quadrant III · Urgent, Not Important",
    tagline: "Deception — interruptions and other people's urgency that need boundaries.",
  },
  Q4: {
    id: "Q4",
    label: "Quadrant IV · Not Urgent, Not Important",
    tagline: "Waste — low-value busywork you can safely trim or drop.",
  },
};

const ARCHETYPES = [
  {
    id: "meeting",
    patterns: [
      /\bstakeholder/i,
      /\bmeeting\b/i,
      /\bworkshop\b/i,
      /\bcalendar\b/i,
      /\bagenda\b/i,
      /\binvite\b/i,
      /\bcatch[- ]?up\b/i,
      /\bpresent(ation|ing)?\b/i,
      /\bbrief(ing)?\b/i,
    ],
    quadrantId: "Q2",
    quadrantReason:
      "A well-planned meeting sits in Quadrant II (Important, Not Urgent): investing 15 minutes in an outcome, agenda, and pre-reading prevents hours of Q1 rework later.",
    summary: (topic) =>
      `Treat ${topic} as a focused Quadrant II conversation with a clear decision goal, tight attendee list, and shared value for everyone in the room.`,
    influence: [
      "Your meeting purpose, tight agenda, and brief pre-reading sent ahead of time",
      "Who actually needs to be in the room versus who can simply receive a summary",
      "The open questions you ask first to surface stakeholder constraints",
    ],
    concern: [
      "How busy or defensive a stakeholder's week has been before they walk in",
      "Competing organisational politics outside the scope of this session",
    ],
    actions: (topic) => [
      `Focus on your preparation for ${topic} — your framing, agenda, and calm tone — rather than worrying in advance about how any tricky attendee might react.`,
      `Write down the exact decision, alignment, or next step you want agreed by the end of ${topic}; if no live decision is needed, consider a crisp email instead.`,
      `Keep this firmly in Quadrant II: send a 3-bullet pre-read at least 24 hours ahead so the room doesn't spend half the hour catching up, and keep the invite list tight.`,
      `Before sending the invite, note what each attendee needs out of ${topic} so the session serves their priorities too, not only yours.`,
      `Open by asking for their perspective, constraints, and non-negotiables before pitching your preferred approach — diagnose before prescribing.`,
      `Leave 10 minutes on the clock to explore a Third Alternative: an option that combines their constraints and your goal into something better than either side's starting idea.`,
      `Close with named owners and dates, leave a 10-minute buffer after ${topic} to capture notes while they're fresh, and jot down one tweak for next time.`,
    ],
  },
  {
    id: "conflict",
    patterns: [
      /\bdifficult conversation\b/i,
      /\bconflict\b/i,
      /\bhandover\b/i,
      /\bmissed\b/i,
      /\bcolleague\b/i,
      /\bpushback\b/i,
      /\bdisagree/i,
      /\bfeedback\b/i,
      /\bfrustrat/i,
      /\btension\b/i,
      /\bcomplain/i,
    ],
    quadrantId: "Q2",
    quadrantReason:
      "Addressing friction early and respectfully is Quadrant II relationship maintenance — avoiding it lets small gaps turn into Quadrant I crises.",
    summary: (topic) =>
      `Approach ${topic} with curiosity before judgement, separating the shared standard or process gap from the person.`,
    influence: [
      "Choosing a private, calm time and phrasing your observation around facts, not blame",
      "Listening fully to understand what caused the gap before suggesting a fix",
      "Co-designing a clearer process so the same friction doesn't repeat",
    ],
    concern: [
      "Whether the other person feels initially defensive when the topic is raised",
      "Past habits or workload pressures you didn't create",
    ],
    actions: (topic) => [
      `Choose your response deliberately before ${topic}: stick to observable facts and impact rather than venting or assuming intent.`,
      `Clarify what a good relationship and working agreement look like after ${topic} — you want a stronger future process, not a courtroom win.`,
      `Schedule a quiet, private 15-minute slot promptly rather than letting resentment build or bringing it up in the middle of an urgent rush.`,
      `Frame ${topic} around a shared win: making both of your workdays smoother and preventing avoidable stress for the wider team.`,
      `Start by sharing the specific gap briefly, then ask genuinely what happened from their side — listen without interrupting until you can summarise their view accurately.`,
      `Invite them to co-create a simple checklist, handover trigger, or check-in rule that works for both of your workflows.`,
      `After ${topic}, confirm the agreed change in a brief, warm follow-up note and take a short reset walk so you don't carry residual tension into your next task.`,
    ],
  },
  {
    id: "overload",
    patterns: [
      /\burgent\b/i,
      /\bcompeting\b/i,
      /\bdeadline/i,
      /\btoo many\b/i,
      /\boverload/i,
      /\bjuggl/i,
      /\bfirefight/i,
      /\bpriorit/i,
      /\bbehind\b/i,
      /\binterrupt/i,
    ],
    quadrantId: "Q1",
    quadrantReason:
      "You are currently feeling Quadrant I/III pressure (Urgent deadlines mixed with Urgent noise). Stabilise the true Q1 deadline first, then carve out Q2 space and push back on Q3 interruptions.",
    summary: (topic) =>
      `Separate true Quadrant I commitments from Quadrant III noise in ${topic}, renegotiate timelines early, and protect uninterrupted focus blocks.`,
    influence: [
      "Listing everything on your plate and sorting true Q1/Q2 work from Q3 interruptions",
      "Communicating realistic trade-offs early instead of silently over-promising",
      "Blocking protected focus time with notifications paused",
    ],
    concern: [
      "Other people labelling every request as urgent",
      "Unplanned incoming volume arriving later in the week",
    ],
    actions: (topic) => [
      `Pause for 10 minutes before reacting to ${topic}: step out of firefighting mode and take ownership of your schedule rather than letting the loudest ping run your day.`,
      `Identify the one or two deliverables that will genuinely matter when you look back at this week — treat those as your non-negotiable finish line.`,
      `Sort your requests into the Time Management Matrix: tackle true Q1 deadlines in protected blocks, say a polite "not today" or propose a later date for Q3 noise, and drop Q4 busywork.`,
      `When pushing back on a competing request, offer a transparent Win-Win trade-off: "I can deliver X by Thursday, or Y today if we move X to Monday — which helps you most?"`,
      `Ask requesters what real deadline sits behind their "urgent" tag; many requests only need a partial answer or a quick pointer today.`,
      `Check whether any task can be combined, simplified, or shared with a teammate so the overall outcome is met without duplicating effort.`,
      `Protect lunch, hydration, and a clear end-of-day shutdown — grinding without breaks lowers accuracy and creates tomorrow's Q1 emergencies.`,
    ],
  },
  {
    id: "project",
    patterns: [
      /\bnew project\b/i,
      /\bkick[- ]?off\b/i,
      /\bday one\b/i,
      /\bstart(ing)? a\b/i,
      /\blaunch/i,
      /\bscope\b/i,
      /\broadmap\b/i,
      /\bset (it )?up\b/i,
      /\bplan(ning)?\b/i,
    ],
    quadrantId: "Q2",
    quadrantReason:
      "Early project setup is pure Quadrant II leverage: clear scope, roles, and rhythms on day one prevent months of avoidable firefighting.",
    summary: (topic) =>
      `Use the calm start of ${topic} to lock in clear success criteria, stakeholder alignment, and a sustainable weekly rhythm.`,
    influence: [
      "Writing a one-page definition of success, scope boundaries, and first milestones",
      "Establishing clear roles, decision owners, and a light weekly check-in cadence",
      "Listening to end users and delivery partners before locking in the design",
    ],
    concern: [
      "Shifting external priorities or budget cycles later in the year",
      "Legacy constraints inherited from earlier initiatives",
    ],
    actions: (topic) => [
      `Take initiative on ${topic} by drafting a concise one-page brief yourself rather than waiting for every requirement to arrive neatly packaged.`,
      `Define what "done and successful" looks like in concrete, measurable terms — and explicitly note what is out of scope.`,
      `Build a Quadrant II rhythm from day one: schedule a short weekly planning and risk review before the project gets busy.`,
      `Map out who is affected by ${topic} and make sure the plan delivers visible value to sponsors, contributors, and end users alike.`,
      `Hold short discovery chats with the people closest to the daily work to understand real pain points before committing to a solution.`,
      `Bring different perspectives together early to spot a cleaner, simpler design — a Third Alternative that avoids over-engineering.`,
      `Set a sustainable pace and a lightweight post-milestone reflection habit so the team stays energised through delivery.`,
    ],
  },
  {
    id: "burnout",
    patterns: [
      /\bburn(ed|t)? ?out\b/i,
      /\bback[- ]to[- ]back\b/i,
      /\bexhaust/i,
      /\btired\b/i,
      /\boverwhelm/i,
      /\bstress/i,
      /\benergy\b/i,
      /\brecover/i,
      /\bcapacity\b/i,
    ],
    quadrantId: "Q2",
    quadrantReason:
      "Recovery and boundary-setting are essential Quadrant II investments — neglecting them erodes your production capability (PC) until everything becomes a Quadrant I crisis.",
    summary: (topic) =>
      `Restore your P/PC balance around ${topic} by reclaiming small calendar buffers, trimming low-value commitments, and resetting your weekly rhythm.`,
    influence: [
      "Adding 10–15 minute buffers between meetings and declining optional sessions",
      "Flagging capacity limits honestly before quality or health dips",
      "Protecting sleep, movement, and proper off-screen breaks this week",
    ],
    concern: [
      "Organisational meeting culture or other people's calendar habits",
      "How full the past week already was — you can only reshape what comes next",
    ],
    actions: (topic) => [
      `Acknowledge ${topic} without guilt and focus on the next 48 hours of choices you control — starting with one meeting you can shorten, decline, or turn into an email.`,
      `Picture how you want to feel and show up at work next month; sustainable steady output beats short bursts followed by exhaustion.`,
      `Audit next week's calendar through the Matrix: protect two deep-work blocks and real lunch breaks in Q2, and trim Q3 "just in case" meetings.`,
      `Have an honest, constructive capacity check with your manager or team — protecting your focus is a Win-Win because they get better judgement and fewer errors.`,
      `Listen to what your fatigue is signalling: is the drain coming from volume, unclear priorities, or constant context switching?`,
      `Explore a Third Alternative with your team — such as shared meeting-free mornings, rotating attendance, or asynchronous updates.`,
      `Treat Habit 7 as non-negotiable right now: step away from screens at a set finish time, get outside for a walk, and recharge physically and mentally.`,
    ],
  },
  {
    id: "delegation",
    patterns: [
      /\bdelegat/i,
      /\bassign/i,
      /\bmentor/i,
      /\bcoach/i,
      /\bteam member\b/i,
      /\bjunior\b/i,
      /\btrain(ing)?\b/i,
      /\bsupport(ing)? my team\b/i,
    ],
    quadrantId: "Q2",
    quadrantReason:
      "Stewardship delegation is one of Covey's highest-leverage Quadrant II investments: teaching someone the desired outcome frees your time and grows their capability.",
    summary: (topic) =>
      `Use Covey's stewardship delegation for ${topic}: align clearly on desired results, guidelines, and check-ins, then trust the person with the method.`,
    influence: [
      "Clearly stating the desired outcome, boundaries, and available resources",
      "Agreeing on light check-in milestones instead of micromanaging every step",
      "Giving calm, specific feedback that builds confidence",
    ],
    concern: [
      "The temptation to jump in and do it yourself because it feels faster today",
      "Minor stylistic differences in how someone else approaches the task",
    ],
    actions: (topic) => [
      `Resist the reactive urge to take ${topic} back onto your own plate; invest the extra 15 minutes upfront to set the person up to succeed.`,
      `Describe the finished result and quality standard clearly so you both share the exact same mental picture of "done".`,
      `Treat this handover as Quadrant II capability-building: schedule two short check-in points rather than hovering in the middle.`,
      `Connect ${topic} to the person's growth goals so it feels like genuine trust and development, not just offloaded busywork.`,
      `Ask what questions, tools, or context they need — and let them explain the plan back in their own words to confirm shared understanding.`,
      `Stay open to their way of solving the task; their fresh approach may uncover a cleaner method than your usual routine.`,
      `Debrief briefly once it wraps up — celebrate what worked, note one improvement, and enjoy the capacity you've freed up.`,
    ],
  },
  {
    id: "decision",
    patterns: [
      /\bdecid/i,
      /\bdecision\b/i,
      /\bchoose\b/i,
      /\boption/i,
      /\bcareer\b/i,
      /\bjob\b/i,
      /\brole\b/i,
      /\bpropos/i,
      /\bpitch\b/i,
      /\bbudget\b/i,
      /\bstrateg/i,
    ],
    quadrantId: "Q2",
    quadrantReason:
      "Stepping back to weigh a meaningful decision carefully is classic Quadrant II leadership — clarity now prevents costly course corrections later.",
    summary: (topic) =>
      `Evaluate ${topic} against your longer-term principles and criteria first, then test assumptions with people who hold a different view.`,
    influence: [
      "Writing down 3–4 clear criteria that matter most before comparing options",
      "Gathering missing facts and talking with someone who has walked a similar path",
      "Setting a sensible decision date so analysis doesn't drift into inaction",
    ],
    concern: [
      "Guaranteed certainty about every future outcome — no decision offers 100%",
      "Uncontrolled market or external changes after you decide",
    ],
    actions: (topic) => [
      `Own the timing and quality of your thinking on ${topic} — gather the key facts you can verify rather than waiting for perfect certainty.`,
      `Test each option against your longer-term direction: which choice will you still respect yourself for making a year from now?`,
      `Carve out 30 quiet Quadrant II minutes away from notifications to list your top three criteria and weigh the trade-offs calmly.`,
      `Consider how each path affects the key people around you, aiming for a choice that creates sustainable mutual value.`,
      `Speak with one or two trusted voices who see ${topic} from a different angle — listen to understand their reservations before defending your lean.`,
      `Before locking into an either/or choice, ask if there is a Third Alternative — a staged trial, hybrid option, or smaller reversible first step.`,
      `Once you decide, set a calm review date to learn from the outcome and step away from second-guessing so your energy stays clear.`,
    ],
  },
];

function extractTopic(rawPrompt) {
  const cleaned = String(rawPrompt || "")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[?.!]+$/, "");
  if (!cleaned) return "this situation";

  const stripped = cleaned
    .replace(/^(i need to|i want to|i have to|i'm trying to|im trying to|how do i|how should i|what should i do about|help me with|i'm|im)\s+/i, "")
    .replace(/\s*[—–-]\s*what should i take into consideration$/i, "")
    .replace(/\s*,?\s*what should i take into consideration$/i, "")
    .trim();

  const candidate = stripped || cleaned;
  if (candidate.length <= 68) {
    return candidate.charAt(0).toLowerCase() + candidate.slice(1);
  }
  return candidate.slice(0, 65).trim().replace(/[,;:\s]+$/, "") + "…";
}

function pickArchetype(prompt) {
  for (const arch of ARCHETYPES) {
    if (arch.patterns.some((re) => re.test(prompt))) {
      return arch;
    }
  }
  return null;
}

export function generateLocalPlan(rawPrompt, fallbackReason = null) {
  const prompt = String(rawPrompt || "").trim();
  const topic = extractTopic(prompt);
  const arch = pickArchetype(prompt);

  if (arch) {
    const qMeta = QUADRANT_META[arch.quadrantId];
    const actions = arch.actions(topic);
    return {
      prompt,
      summary: arch.summary(topic),
      quadrant: {
        id: qMeta.id,
        label: qMeta.label,
        tagline: qMeta.tagline,
        reason: arch.quadrantReason,
      },
      circles: {
        influence: arch.influence,
        concern: arch.concern,
      },
      steps: HABIT_META.map((m, idx) => ({
        ...m,
        action: actions[idx],
      })),
      meta: {
        engine: "local",
        model: "In-browser Covey Logic Engine",
        fallback: Boolean(fallbackReason),
        fallbackReason,
      },
    };
  }

  // General Covey plan referencing the user's specific topic
  const qMeta = QUADRANT_META.Q2;
  const actions = [
    `Separate what you can directly shape in ${topic} (your preparation, attitude, and next concrete step) from outside factors you cannot control.`,
    `Write a single sentence describing what a great outcome looks like for ${topic} before taking action.`,
    `Give ${topic} focused Quadrant II attention — schedule a short, uninterrupted block to prepare properly rather than squeezing it between urgent pings.`,
    `Consider everyone touched by ${topic} and look for an approach that respects their needs alongside yours.`,
    `Before locking in your view, ask genuine questions to understand the constraints and context of the other people involved.`,
    `Stay open to a Third Alternative — a creative option that improves on the obvious either/or choices in front of you.`,
    `Capture clear next steps, protect a brief pause to recharge, and note one lesson from ${topic} you can reuse next time.`,
  ];

  return {
    prompt,
    summary: `Work through ${topic} calmly from the inside out: clarify your own goal and priorities first, align thoughtfully with others, and keep your pace sustainable.`,
    quadrant: {
      id: qMeta.id,
      label: qMeta.label,
      tagline: qMeta.tagline,
      reason:
        "Most everyday decisions benefit from Quadrant II thinking (Important, Not Urgent): stepping back to plan thoughtfully prevents rushed Quadrant I fixes later.",
    },
    circles: {
      influence: [
        `Your clarity on the desired outcome for ${topic}`,
        "The preparation, questions, and tone you bring to the next step",
        "The boundaries and time you protect to handle it well",
      ],
      concern: [
        "Other people's immediate mood or unspoken assumptions",
        "Broader external factors outside your direct reach right now",
      ],
    },
    steps: HABIT_META.map((m, idx) => ({
      ...m,
      action: actions[idx],
    })),
    meta: {
      engine: "local",
      model: "In-browser Covey Logic Engine",
      fallback: Boolean(fallbackReason),
      fallbackReason,
    },
  };
}

/**
 * Validates and normalises a JSON payload returned by /api/plan so the UI always receives
 * a clean, complete 7-step plan with valid Quadrant and Circle of Influence data.
 */
export function normalizeApiPlan(raw, originalPrompt) {
  if (!raw || typeof raw !== "object") return null;
  if (!Array.isArray(raw.steps) || raw.steps.length !== 7) return null;

  const qId = ["Q1", "Q2", "Q3", "Q4"].includes(raw.quadrant?.id) ? raw.quadrant.id : "Q2";
  const qMeta = QUADRANT_META[qId];

  const influence = Array.isArray(raw.circles?.influence)
    ? raw.circles.influence.map((s) => String(s).trim()).filter(Boolean).slice(0, 4)
    : [];
  const concern = Array.isArray(raw.circles?.concern)
    ? raw.circles.concern.map((s) => String(s).trim()).filter(Boolean).slice(0, 4)
    : [];

  if (influence.length === 0 || concern.length === 0) return null;

  const steps = HABIT_META.map((meta, idx) => {
    const incoming = raw.steps.find((s) => Number(s?.habit) === meta.habit) || raw.steps[idx];
    const action = String(incoming?.action || "").trim();
    if (!action) return null;
    return {
      ...meta,
      principle: String(incoming?.principle || meta.principle).trim() || meta.principle,
      why: String(incoming?.why || meta.why).trim() || meta.why,
      action,
    };
  });

  if (steps.some((s) => !s)) return null;

  return {
    prompt: originalPrompt,
    summary: String(raw.summary || "").trim() || `A 7-step Covey perspective on: ${originalPrompt}`,
    quadrant: {
      id: qMeta.id,
      label: qMeta.label,
      tagline: qMeta.tagline,
      reason: String(raw.quadrant?.reason || qMeta.tagline).trim(),
    },
    circles: {
      influence,
      concern,
    },
    steps,
    meta: {
      engine: "ai",
      model: String(raw.meta?.model || "@cf/meta/llama-3.3-70b-instruct-fp8-fast"),
      fallback: false,
      fallbackReason: null,
    },
  };
}

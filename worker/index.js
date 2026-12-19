const MODEL_ID = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const RATE_LIMIT_MAX = 20;
const RATE_LIMIT_WINDOW_SEC = 3600;

const SYSTEM_PROMPT = `You are a calm, practical workplace and everyday decision coach grounded strictly in Stephen R. Covey's "The 7 Habits of Highly Effective People" (including Appendix B: A Quadrant II Day at the Office).

Use Australian English spelling (e.g. organise, prioritise, behaviour, centre). Keep your tone warm, grounded, non-preachy, and concrete.

Given a user's everyday situation, return ONLY valid JSON matching the exact schema requested:
- summary: 1 concise sentence framing the situation through a 7 Habits lens.
- quadrant: classify the situation into Q1 (Urgent & Important), Q2 (Important, Not Urgent), Q3 (Urgent, Not Important), or Q4 (Not Urgent, Not Important), with a short plain-English reason explaining why and how to steer toward Q2 effectiveness.
- circles:
  - influence: 2 to 3 short, concrete bullets describing what the user can directly shape right now.
  - concern: 2 to 3 short bullets describing what sits outside their direct control.
- steps: an array of EXACTLY 7 objects in order (habit 1 through 7):
  1. Be Proactive (Circle of Influence)
  2. Begin with the End in Mind (Mental Creation)
  3. Put First Things First (Quadrant II Focus)
  4. Think Win-Win (Mutual Benefit)
  5. Seek First to Understand, Then to Be Understood (Diagnose Before Prescribing)
  6. Synergize (Third Alternative)
  7. Sharpen the Saw (P/PC Balance)
  Each step must have:
  - habit: integer 1..7
  - principle: short Covey principle tag (2–4 words)
  - action: 1–2 specific, actionable sentences tailored directly to the user's situation (never generic filler).
  - why: 1 concise sentence explaining why this habit helps here for readers new to the book.`;

const RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    summary: { type: "string" },
    quadrant: {
      type: "object",
      properties: {
        id: { type: "string", enum: ["Q1", "Q2", "Q3", "Q4"] },
        reason: { type: "string" },
      },
      required: ["id", "reason"],
    },
    circles: {
      type: "object",
      properties: {
        influence: { type: "array", items: { type: "string" }, minItems: 2, maxItems: 3 },
        concern: { type: "array", items: { type: "string" }, minItems: 2, maxItems: 3 },
      },
      required: ["influence", "concern"],
    },
    steps: {
      type: "array",
      minItems: 7,
      maxItems: 7,
      items: {
        type: "object",
        properties: {
          habit: { type: "integer", minimum: 1, maximum: 7 },
          principle: { type: "string" },
          action: { type: "string" },
          why: { type: "string" },
        },
        required: ["habit", "principle", "action", "why"],
      },
    },
  },
  required: ["summary", "quadrant", "circles", "steps"],
};

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

async function checkRateLimit(request) {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const bucket = Math.floor(Date.now() / (RATE_LIMIT_WINDOW_SEC * 1000));
  const cacheKey = new Request(`https://rate-limit.internal/habits/${encodeURIComponent(ip)}/${bucket}`);
  const cache = caches.default;

  const existing = await cache.match(cacheKey);
  let count = 0;
  if (existing) {
    const parsed = Number(await existing.text());
    if (Number.isFinite(parsed)) count = parsed;
  }

  if (count >= RATE_LIMIT_MAX) {
    return { allowed: false, remaining: 0 };
  }

  const nextCount = count + 1;
  await cache.put(
    cacheKey,
    new Response(String(nextCount), {
      headers: { "Cache-Control": `public, max-age=${RATE_LIMIT_WINDOW_SEC}` },
    })
  );

  return { allowed: true, remaining: Math.max(0, RATE_LIMIT_MAX - nextCount) };
}

function extractJsonObject(raw) {
  if (raw && typeof raw === "object") return raw;
  const text = String(raw || "").trim();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    const stripped = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    try {
      return JSON.parse(stripped);
    } catch {
      const firstBrace = stripped.indexOf("{");
      const lastBrace = stripped.lastIndexOf("}");
      if (firstBrace >= 0 && lastBrace > firstBrace) {
        try {
          return JSON.parse(stripped.slice(firstBrace, lastBrace + 1));
        } catch {
          return null;
        }
      }
      return null;
    }
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health" && request.method === "GET") {
      return jsonResponse({ ok: true, model: MODEL_ID });
    }

    if (url.pathname !== "/api/plan") {
      return jsonResponse({ error: "Not found" }, 404);
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed" }, 405);
    }

    const limit = await checkRateLimit(request);
    if (!limit.allowed) {
      return jsonResponse({ error: "Hourly request limit reached. Please use Local Mode or try again later." }, 429);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ error: "Invalid JSON payload" }, 400);
    }

    const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";
    if (prompt.length < 4 || prompt.length > 600) {
      return jsonResponse({ error: "Prompt must be between 4 and 600 characters." }, 400);
    }

    try {
      const aiResult = await env.AI.run(MODEL_ID, {
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: `Situation: ${prompt}` },
        ],
        max_tokens: 1100,
        temperature: 0.35,
        response_format: {
          type: "json_schema",
          json_schema: RESPONSE_SCHEMA,
        },
      });

      const parsed = extractJsonObject(aiResult?.response ?? aiResult);
      if (!parsed || !Array.isArray(parsed.steps) || parsed.steps.length !== 7) {
        return jsonResponse({ error: "Model returned incomplete plan" }, 502);
      }

      return jsonResponse({
        summary: parsed.summary,
        quadrant: parsed.quadrant,
        circles: parsed.circles,
        steps: parsed.steps,
        meta: {
          engine: "ai",
          model: MODEL_ID,
        },
      });
    } catch {
      return jsonResponse({ error: "AI service temporarily unavailable" }, 502);
    }
  },
};

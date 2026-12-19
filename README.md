# The 7 Habits Decision Planner

A calm, practical decision-making companion grounded in Stephen R. Covey's *The 7 Habits of Highly Effective People*.

Type an everyday work or life situation and map out a tailored 7-step plan across Private Victory (Habits 1–3), Public Victory (Habits 4–6), and Renewal (Habit 7), alongside visual references for the **Time Management Matrix (Quadrants I–IV)**, the **Circle of Influence vs Circle of Concern**, and the **Maturity Continuum**.

## Hybrid Engine
- **AI Mode:** Powered by a same-origin Cloudflare Worker (`/api/plan`) running Meta Llama 3.3 70B Instruct (`@cf/meta/llama-3.3-70b-instruct-fp8-fast`) on Cloudflare Workers AI. Prompts are not logged or stored.
- **Local Mode (100% Private):** A deterministic in-browser Covey logic engine (`js/localEngine.js`) that runs entirely on your device with zero network requests, and also serves as an automatic fallback if AI Mode is unavailable or rate-limited.

## Local Development & Tests
```bash
node --test tests/engine.test.mjs
```

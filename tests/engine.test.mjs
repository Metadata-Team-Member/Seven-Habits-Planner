import test from "node:test";
import assert from "node:assert/strict";
import { generateLocalPlan, normalizeApiPlan } from "../js/localEngine.js";
import { renderContinuumSvg, renderQuadrantMatrixSvg, renderCirclesSvg } from "../js/diagrams.js";

test("stakeholder meeting maps to Q2 with 7 tailored steps", () => {
  const plan = generateLocalPlan("I need to book a stakeholder meeting — what should I take into consideration?");
  assert.equal(plan.quadrant.id, "Q2");
  assert.equal(plan.steps.length, 7);
  assert.equal(plan.meta.engine, "local");
  assert.ok(plan.circles.influence.length >= 2);
  assert.ok(plan.circles.concern.length >= 2);
  assert.match(plan.steps[1].action, /decision|alignment|stakeholder/i);
});

test("competing urgent requests maps to Q1", () => {
  const plan = generateLocalPlan("I have too many urgent requests competing with a big deadline this week");
  assert.equal(plan.quadrant.id, "Q1");
  assert.equal(plan.steps.length, 7);
});

test("all example prompts produce valid 7-step plans", () => {
  const prompts = [
    "I need to have a difficult conversation with a colleague who missed a handover",
    "I'm taking on a new project and want to set it up properly from day one",
    "I've been running back-to-back all week and feel burned out",
    "I want to delegate a recurring report to a junior team member",
    "Should I propose a new tool for our team workflow?",
    "Organising our family holiday budget for next winter",
  ];
  for (const p of prompts) {
    const plan = generateLocalPlan(p);
    assert.equal(plan.steps.length, 7, `Expected 7 steps for: ${p}`);
    for (let i = 0; i < 7; i++) {
      assert.equal(plan.steps[i].habit, i + 1);
      assert.ok(plan.steps[i].action.length > 20);
    }
  }
});

test("normalizeApiPlan validates and normalises AI responses", () => {
  const sample = {
    summary: "A calm Q2 plan.",
    quadrant: { id: "Q2", reason: "Preparation pays off." },
    circles: { influence: ["Agenda", "Questions"], concern: ["Moods", "Weather"] },
    steps: [1, 2, 3, 4, 5, 6, 7].map((h) => ({
      habit: h,
      principle: "Core principle",
      action: `Action for habit ${h}`,
      why: `Why habit ${h}`,
    })),
    meta: { model: "@cf/meta/llama-3.3-70b-instruct-fp8-fast" },
  };
  const out = normalizeApiPlan(sample, "Test prompt");
  assert.ok(out);
  assert.equal(out.meta.engine, "ai");
  assert.equal(out.quadrant.id, "Q2");
  assert.equal(out.steps.length, 7);

  // Reject incomplete steps
  assert.equal(normalizeApiPlan({ ...sample, steps: sample.steps.slice(0, 5) }, "Test"), null);
});

test("SVG diagrams render cleanly with active quadrant and progress", () => {
  const m = renderQuadrantMatrixSvg("Q1");
  assert.match(m, /YOUR FOCUS/);
  assert.match(m, /Q1 · NECESSITY/);

  const c = renderCirclesSvg(3, 2);
  assert.ok(c.includes("CIRCLE OF INFLUENCE (3 items)"));
  assert.ok(c.includes("CIRCLE OF CONCERN (2 items)"));

  const flow = renderContinuumSvg(new Set([1, 2, 4, 7]));
  assert.ok(flow.includes("2/3 ✓"));
  assert.ok(flow.includes("1/3 ✓"));
  assert.ok(flow.includes("1/1 ✓"));
});

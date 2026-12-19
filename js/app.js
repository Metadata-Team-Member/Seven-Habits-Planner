import { generateLocalPlan, normalizeApiPlan } from "./localEngine.js?v=1";
import { renderContinuumSvg, renderQuadrantMatrixSvg, renderCirclesSvg } from "./diagrams.js?v=1";

const els = {
  modeAi: document.getElementById("mode-ai"),
  modeLocal: document.getElementById("mode-local"),
  modeHint: document.getElementById("mode-hint"),
  input: document.getElementById("situation-input"),
  submitBtn: document.getElementById("submit-btn"),
  chips: document.getElementById("example-chips"),
  statusBanner: document.getElementById("status-banner"),
  resultsSection: document.getElementById("results-section"),
  engineBadge: document.getElementById("engine-badge"),
  progressBadge: document.getElementById("progress-badge"),
  copyBtn: document.getElementById("copy-btn"),
  copyBtnText: document.getElementById("copy-btn-text"),
  resetBtn: document.getElementById("reset-btn"),
  resultsHeading: document.getElementById("results-heading"),
  situationSummary: document.getElementById("situation-summary"),
  continuumMount: document.getElementById("continuum-mount"),
  quadrantPill: document.getElementById("quadrant-pill"),
  quadrantReason: document.getElementById("quadrant-reason"),
  matrixMount: document.getElementById("matrix-mount"),
  circlesMount: document.getElementById("circles-mount"),
  circlesLists: document.getElementById("circles-lists"),
  planGroups: document.getElementById("plan-groups"),
};

const state = {
  mode: "ai", // "ai" | "local"
  busy: false,
  currentPlan: null,
  doneSet: new Set(),
};

function setMode(nextMode) {
  state.mode = nextMode;
  const isAi = nextMode === "ai";
  els.modeAi.classList.toggle("is-active", isAi);
  els.modeAi.setAttribute("aria-pressed", String(isAi));
  els.modeLocal.classList.toggle("is-active", !isAi);
  els.modeLocal.setAttribute("aria-pressed", String(!isAi));
  els.modeHint.textContent = isAi
    ? "Tailored AI plans via Cloudflare · falls back to Local Mode automatically"
    : "100% in-browser Covey logic · nothing leaves your device";
}

function showStatus(message, { loading = false, warn = false } = {}) {
  els.statusBanner.classList.remove("is-hidden", "is-warn");
  if (warn) els.statusBanner.classList.add("is-warn");
  els.statusBanner.replaceChildren();
  if (loading) {
    const spin = document.createElement("span");
    spin.className = "spinner";
    spin.setAttribute("aria-hidden", "true");
    els.statusBanner.appendChild(spin);
  }
  const text = document.createElement("span");
  text.textContent = message;
  els.statusBanner.appendChild(text);
}

function hideStatus() {
  els.statusBanner.classList.add("is-hidden");
}

function updateProgress() {
  const count = state.doneSet.size;
  els.progressBadge.textContent = `${count} / 7 ticked`;
  els.continuumMount.innerHTML = renderContinuumSvg(state.doneSet);
}

function renderCirclesLists(circles) {
  els.circlesLists.replaceChildren();

  const makeCol = (title, items, cls) => {
    const col = document.createElement("div");
    col.className = `circle-col ${cls}`;
    const h5 = document.createElement("h5");
    h5.textContent = title;
    const ul = document.createElement("ul");
    for (const item of items) {
      const li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    }
    col.append(h5, ul);
    return col;
  };

  els.circlesLists.append(
    makeCol("● In your control (Influence)", circles.influence, "is-influence"),
    makeCol("○ Outside direct control (Concern)", circles.concern, "is-concern")
  );
}

function renderPlanSteps(steps) {
  els.planGroups.replaceChildren();

  const groups = [
    {
      key: "Private Victory",
      cls: "group-private",
      title: "● Private Victory — Personal Clarity (Habits 1–3)",
      sub: "Get clear within yourself first",
      habits: steps.filter((s) => s.habit <= 3),
    },
    {
      key: "Public Victory",
      cls: "group-public",
      title: "▲ Public Victory — Working With Others (Habits 4–6)",
      sub: "Build trust and stronger shared outcomes",
      habits: steps.filter((s) => s.habit >= 4 && s.habit <= 6),
    },
    {
      key: "Renewal",
      cls: "group-renewal",
      title: "◆ Renewal — Sustainable Capacity (Habit 7)",
      sub: "Protect your energy and learn for next time",
      habits: steps.filter((s) => s.habit === 7),
    },
  ];

  for (const grp of groups) {
    const section = document.createElement("section");
    section.className = `habit-group ${grp.cls}`;

    const head = document.createElement("div");
    head.className = "group-header";
    const h4 = document.createElement("h4");
    h4.className = "group-title";
    h4.textContent = grp.title;
    const sub = document.createElement("span");
    sub.className = "group-sub";
    sub.textContent = grp.sub;
    head.append(h4, sub);

    const ul = document.createElement("ul");
    ul.className = "steps-list";

    for (const step of grp.habits) {
      const li = document.createElement("li");
      li.className = "step-card";
      if (state.doneSet.has(step.habit)) li.classList.add("is-done");

      const checkboxId = `habit-check-${step.habit}`;
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = checkboxId;
      checkbox.className = "step-check";
      checkbox.checked = state.doneSet.has(step.habit);
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          state.doneSet.add(step.habit);
          li.classList.add("is-done");
        } else {
          state.doneSet.delete(step.habit);
          li.classList.remove("is-done");
        }
        updateProgress();
      });

      const body = document.createElement("div");

      const top = document.createElement("div");
      top.className = "step-top";

      const num = document.createElement("span");
      num.className = "step-num";
      num.textContent = `Habit ${step.habit}`;

      const label = document.createElement("label");
      label.className = "step-name";
      label.setAttribute("for", checkboxId);
      label.textContent = step.name;

      const principle = document.createElement("span");
      principle.className = "step-principle";
      principle.textContent = step.principle;

      top.append(num, label, principle);

      const action = document.createElement("p");
      action.className = "step-action";
      action.textContent = step.action;

      const why = document.createElement("p");
      why.className = "step-why";
      const whyStrong = document.createElement("strong");
      whyStrong.textContent = "Why this habit: ";
      why.append(whyStrong, document.createTextNode(step.why));

      body.append(top, action, why);
      li.append(checkbox, body);
      ul.appendChild(li);
    }

    section.append(head, ul);
    els.planGroups.appendChild(section);
  }
}

function renderPlan(plan) {
  state.currentPlan = plan;
  state.doneSet = new Set();

  const isLocal = plan.meta.engine === "local";
  els.engineBadge.classList.toggle("is-local", isLocal);
  if (isLocal) {
    els.engineBadge.textContent = plan.meta.fallback
      ? "🔒 Generated locally · Automatic Private Fallback"
      : "🔒 Generated locally · Private Mode";
  } else {
    const shortModel = plan.meta.model.replace(/^@cf\/[^/]+\//, "");
    els.engineBadge.textContent = `✦ Generated with AI · ${shortModel}`;
  }

  els.resultsHeading.textContent = `“${plan.prompt}”`;
  els.situationSummary.textContent = plan.summary;

  els.quadrantPill.textContent = plan.quadrant.label;
  els.quadrantReason.textContent = plan.quadrant.reason;
  els.matrixMount.innerHTML = renderQuadrantMatrixSvg(plan.quadrant.id);

  els.circlesMount.innerHTML = renderCirclesSvg(
    plan.circles.influence.length,
    plan.circles.concern.length
  );
  renderCirclesLists(plan.circles);

  renderPlanSteps(plan.steps);
  updateProgress();

  els.resultsSection.classList.remove("is-hidden");
  els.resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function fetchAiPlan(prompt) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch("/api/plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
      signal: controller.signal,
    });
    if (res.status === 429) {
      throw new Error("AI hourly limit reached — switched to Local Mode automatically.");
    }
    if (!res.ok) {
      throw new Error(`AI endpoint unavailable (HTTP ${res.status}) — switched to Local Mode automatically.`);
    }
    const data = await res.json();
    const normalized = normalizeApiPlan(data, prompt);
    if (!normalized) {
      throw new Error("AI returned an unexpected format — switched to Local Mode automatically.");
    }
    return normalized;
  } finally {
    clearTimeout(timer);
  }
}

async function handleSubmit() {
  const prompt = els.input.value.trim();
  if (prompt.length < 4) {
    showStatus("Please enter a short description of your decision or situation (at least 4 characters).", { warn: true });
    els.input.focus();
    return;
  }
  if (state.busy) return;

  state.busy = true;
  els.submitBtn.disabled = true;

  try {
    if (state.mode === "local") {
      hideStatus();
      const plan = generateLocalPlan(prompt);
      renderPlan(plan);
    } else {
      showStatus("Mapping your 7-step plan with Cloudflare Workers AI…", { loading: true });
      try {
        const aiPlan = await fetchAiPlan(prompt);
        hideStatus();
        renderPlan(aiPlan);
      } catch (err) {
        const reason = err instanceof Error ? err.message : "AI temporarily unavailable — switched to Local Mode.";
        showStatus(reason, { warn: true });
        const fallbackPlan = generateLocalPlan(prompt, reason);
        renderPlan(fallbackPlan);
      }
    }
  } finally {
    state.busy = false;
    els.submitBtn.disabled = false;
  }
}

function buildPlanMarkdown(plan) {
  const lines = [
    `# 7 Habits Plan: ${plan.prompt}`,
    "",
    `**Summary:** ${plan.summary}`,
    `**Time Management Focus:** ${plan.quadrant.label} — ${plan.quadrant.reason}`,
    "",
    "## Circle of Influence (In your control)",
    ...plan.circles.influence.map((x) => `- ${x}`),
    "",
    "## Circle of Concern (Outside direct control)",
    ...plan.circles.concern.map((x) => `- ${x}`),
    "",
    "## 7-Step Considerations",
    ...plan.steps.map((s) => {
      const box = state.doneSet.has(s.habit) ? "[x]" : "[ ]";
      return `- ${box} **Habit ${s.habit} — ${s.name} (${s.principle}):** ${s.action}`;
    }),
  ];
  return lines.join("\n");
}

async function handleCopy() {
  if (!state.currentPlan) return;
  const text = buildPlanMarkdown(state.currentPlan);
  try {
    await navigator.clipboard.writeText(text);
    els.copyBtnText.textContent = "Copied!";
    setTimeout(() => {
      els.copyBtnText.textContent = "Copy 7-Step Plan";
    }, 2000);
  } catch {
    showStatus("Could not access clipboard in this browser — you can select and copy the text directly.", { warn: true });
  }
}

function handleReset() {
  state.currentPlan = null;
  state.doneSet = new Set();
  els.resultsSection.classList.add("is-hidden");
  hideStatus();
  els.input.value = "";
  els.input.focus();
}

// Event bindings
els.modeAi.addEventListener("click", () => setMode("ai"));
els.modeLocal.addEventListener("click", () => setMode("local"));
els.submitBtn.addEventListener("click", handleSubmit);
els.copyBtn.addEventListener("click", handleCopy);
els.resetBtn.addEventListener("click", handleReset);

els.input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (!e.shiftKey || e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    handleSubmit();
  }
});

els.chips.addEventListener("click", (e) => {
  const btn = e.target.closest("button.chip");
  if (!btn) return;
  const sample = btn.getAttribute("data-prompt");
  if (!sample) return;
  els.input.value = sample;
  handleSubmit();
});

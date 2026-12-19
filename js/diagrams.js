function escapeXml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Renders the 7-Habit Maturity Continuum visual flow:
 * 1-3 Private Victory -> 4-6 Public Victory -> 7 Renewal
 */
export function renderContinuumSvg(doneSet = new Set()) {
  const privateDone = [1, 2, 3].filter((n) => doneSet.has(n)).length;
  const publicDone = [4, 5, 6].filter((n) => doneSet.has(n)).length;
  const renewalDone = doneSet.has(7) ? 1 : 0;

  return `
    <svg viewBox="0 0 920 118" role="img" aria-label="The 7-Habit Maturity Continuum: Habits 1 to 3 Private Victory lead to Habits 4 to 6 Public Victory, sustained by Habit 7 Renewal">
      <rect x="0" y="0" width="920" height="118" rx="10" fill="#0c1222" />

      <!-- Private Victory -->
      <rect x="14" y="14" width="276" height="90" rx="10" fill="#141d34" stroke="#63d2c6" stroke-width="1.8" />
      <text x="30" y="38" fill="#63d2c6" font-size="13" font-weight="700" font-family="system-ui, sans-serif">● HABITS 1–3 · PRIVATE VICTORY</text>
      <text x="30" y="59" fill="#eef3fb" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Personal Clarity &amp; Self-Leadership</text>
      <text x="30" y="80" fill="#a6b7d4" font-size="12" font-family="system-ui, sans-serif">Proactive · End in Mind · First Things First</text>
      <rect x="226" y="22" width="52" height="22" rx="11" fill="#0c1222" stroke="#63d2c6" stroke-opacity="0.55" />
      <text x="252" y="37" text-anchor="middle" fill="#63d2c6" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">${privateDone}/3 ✓</text>

      <!-- Arrow 1 -->
      <line x1="298" y1="59" x2="328" y2="59" stroke="#a6b7d4" stroke-width="2" />
      <polygon points="328,53 339,59 328,65" fill="#a6b7d4" />

      <!-- Public Victory -->
      <rect x="346" y="14" width="276" height="90" rx="10" fill="#141d34" stroke="#f2a93b" stroke-width="1.8" />
      <text x="362" y="38" fill="#f2a93b" font-size="13" font-weight="700" font-family="system-ui, sans-serif">▲ HABITS 4–6 · PUBLIC VICTORY</text>
      <text x="362" y="59" fill="#eef3fb" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Working Effectively With Others</text>
      <text x="362" y="80" fill="#a6b7d4" font-size="12" font-family="system-ui, sans-serif">Win-Win · Seek to Understand · Synergize</text>
      <rect x="558" y="22" width="52" height="22" rx="11" fill="#0c1222" stroke="#f2a93b" stroke-opacity="0.55" />
      <text x="584" y="37" text-anchor="middle" fill="#f2a93b" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">${publicDone}/3 ✓</text>

      <!-- Arrow 2 -->
      <line x1="630" y1="59" x2="660" y2="59" stroke="#a6b7d4" stroke-width="2" />
      <polygon points="660,53 671,59 660,65" fill="#a6b7d4" />

      <!-- Renewal -->
      <rect x="678" y="14" width="228" height="90" rx="10" fill="#141d34" stroke="#e88b5a" stroke-width="1.8" />
      <text x="694" y="38" fill="#e88b5a" font-size="13" font-weight="700" font-family="system-ui, sans-serif">◆ HABIT 7 · RENEWAL</text>
      <text x="694" y="59" fill="#eef3fb" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Sharpen the Saw</text>
      <text x="694" y="80" fill="#a6b7d4" font-size="12" font-family="system-ui, sans-serif">Sustainable energy &amp; learning</text>
      <rect x="842" y="22" width="52" height="22" rx="11" fill="#0c1222" stroke="#e88b5a" stroke-opacity="0.55" />
      <text x="868" y="37" text-anchor="middle" fill="#e88b5a" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">${renewalDone}/1 ✓</text>
    </svg>
  `;
}

/**
 * Renders the Time Management Matrix (Quadrants I-IV) with the active quadrant highlighted.
 */
export function renderQuadrantMatrixSvg(activeId = "Q2") {
  const active = ["Q1", "Q2", "Q3", "Q4"].includes(activeId) ? activeId : "Q2";

  const cells = [
    {
      id: "Q1",
      x: 56,
      y: 38,
      title: "Q1 · NECESSITY",
      badge: "▲ Urgent & Important",
      line1: "Crises, pressing deadlines,",
      line2: "firefighting problems.",
      accent: "#e88b5a",
    },
    {
      id: "Q2",
      x: 274,
      y: 38,
      title: "Q2 · EFFECTIVENESS",
      badge: "★ Important, Not Urgent",
      line1: "Planning, preparation,",
      line2: "relationships & prevention.",
      accent: "#63d2c6",
    },
    {
      id: "Q3",
      x: 56,
      y: 162,
      title: "Q3 · DECEPTION",
      badge: "◆ Urgent, Not Important",
      line1: "Interruptions, noise,",
      line2: "other people's priorities.",
      accent: "#f2a93b",
    },
    {
      id: "Q4",
      x: 274,
      y: 162,
      title: "Q4 · WASTE",
      badge: "○ Not Urgent, Not Important",
      line1: "Busywork, escape habits,",
      line2: "time-wasters to trim.",
      accent: "#8aa0c4",
    },
  ];

  const rects = cells
    .map((c) => {
      const isActive = c.id === active;
      const fill = isActive ? "#1e2e52" : "#0e1629";
      const stroke = isActive ? c.accent : "#2b3b5c";
      const strokeWidth = isActive ? "2.6" : "1.2";
      const pill = isActive
        ? `<rect x="${c.x + 114}" y="${c.y + 8}" width="88" height="20" rx="10" fill="${c.accent}" />
           <text x="${c.x + 158}" y="${c.y + 22}" text-anchor="middle" fill="#0b1324" font-size="10.5" font-weight="800" font-family="system-ui, sans-serif">● YOUR FOCUS</text>`
        : "";

      return `
        <g>
          <rect x="${c.x}" y="${c.y}" width="210" height="114" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />
          <text x="${c.x + 12}" y="${c.y + 24}" fill="${isActive ? c.accent : "#a6b7d4"}" font-size="12" font-weight="800" font-family="system-ui, sans-serif">${escapeXml(c.title)}</text>
          ${pill}
          <text x="${c.x + 12}" y="${c.y + 47}" fill="${isActive ? "#eef3fb" : "#c5d4ec"}" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">${escapeXml(c.badge)}</text>
          <text x="${c.x + 12}" y="${c.y + 72}" fill="#a6b7d4" font-size="11.5" font-family="system-ui, sans-serif">${escapeXml(c.line1)}</text>
          <text x="${c.x + 12}" y="${c.y + 90}" fill="#a6b7d4" font-size="11.5" font-family="system-ui, sans-serif">${escapeXml(c.line2)}</text>
        </g>
      `;
    })
    .join("");

  return `
    <svg viewBox="0 0 496 290" role="img" aria-label="Time Management Matrix showing Quadrants 1 to 4 with ${escapeXml(active)} highlighted">
      <rect x="0" y="0" width="496" height="290" rx="10" fill="#0c1222" />

      <!-- Column headers -->
      <text x="161" y="23" text-anchor="middle" fill="#eef3fb" font-size="12" font-weight="700" font-family="system-ui, sans-serif">URGENT</text>
      <text x="379" y="23" text-anchor="middle" fill="#63d2c6" font-size="12" font-weight="700" font-family="system-ui, sans-serif">NOT URGENT</text>

      <!-- Row headers -->
      <text x="24" y="95" text-anchor="middle" fill="#eef3fb" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif" transform="rotate(-90 24 95)">IMPORTANT</text>
      <text x="24" y="219" text-anchor="middle" fill="#a6b7d4" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif" transform="rotate(-90 24 219)">NOT IMPORTANT</text>

      ${rects}
    </svg>
  `;
}

/**
 * Renders the concentric Circle of Concern (outer) and Circle of Influence (inner).
 */
export function renderCirclesSvg(influenceCount = 3, concernCount = 2) {
  return `
    <svg viewBox="0 0 496 210" role="img" aria-label="Concentric circles diagram: outer Circle of Concern containing inner Circle of Influence">
      <rect x="0" y="0" width="496" height="210" rx="10" fill="#0c1222" />

      <!-- Outer Circle of Concern -->
      <ellipse cx="248" cy="105" rx="212" ry="88" fill="#121b30" stroke="#7d92b6" stroke-width="1.8" stroke-dasharray="6 4" />
      <text x="248" y="38" text-anchor="middle" fill="#a6b7d4" font-size="12" font-weight="700" font-family="system-ui, sans-serif">○ CIRCLE OF CONCERN (${concernCount} items)</text>
      <text x="248" y="54" text-anchor="middle" fill="#8aa0c4" font-size="11" font-family="system-ui, sans-serif">Outside your direct control — notice it, don't dwell in it</text>

      <!-- Inner Circle of Influence -->
      <ellipse cx="248" cy="126" rx="146" ry="54" fill="#172b3d" stroke="#63d2c6" stroke-width="2.4" />
      <text x="248" y="114" text-anchor="middle" fill="#63d2c6" font-size="13" font-weight="800" font-family="system-ui, sans-serif">● CIRCLE OF INFLUENCE (${influenceCount} items)</text>
      <text x="248" y="134" text-anchor="middle" fill="#eef3fb" font-size="11.5" font-weight="600" font-family="system-ui, sans-serif">What you can directly shape right now</text>
      <text x="248" y="152" text-anchor="middle" fill="#a6b7d4" font-size="11" font-family="system-ui, sans-serif">Proactive energy expands this circle over time</text>
    </svg>
  `;
}

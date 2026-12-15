// --- PORTFOLIO PROJECTS DATA ---
// --- 1. PORTFOLIO PROJECTS DATA (Add or edit your items here!) ---
export const portfolioProjects = [
  {
    id: "Postal Paws",
    slotLabel: "Postal Paws",
    category: "UE5 / SYSTEMS",
    title: "Team Lead / Tech Artist",
    desc: "Multi-disapline game created as a school project for Level Up 2027. My role for the project was a team lead for the programmers and worked on the organizational aspect, kept things on track and also worked on the UI, shaders and character rigging.",
    highlights: [" ", " ", " "],
    image: "",
    tags: ["Unreal Engine 5", "Blueprints"],
    link: "",
  },
  {
    id: "The Be-Eaten Path",
    slotLabel: "The Be-Eaten Path",
    category: "C++ / UI",
    title: " ",
    desc: "2D side scroller in C++ with Raylib and raygui made with 2 others. I worked on the UI for the game, intergrating a 9 slot hot bar, health system and block selection icon. ",
    highlights: ["9 slot hot bar", "Main menu", "Health system"],
    image: "",
    tags: ["C++", "Raylib", "raygui", "Game Architecture"],
    link: "",
  },
  {
    id: "Please Take One",
    slotLabel: "Please Take One",
    category: "Game Jam",
    title: "Please Take One - Global Game Jam 2026",
    desc: "This was my first game jam game made with 2 other people. I made the porch, background and road from premade assets. For my first game jam I think it went pretty well.",
    highlights: ["Level Design", "Example", "Example"],
    image: "assets/PleaseTakeOne.gif",
    tags: ["Unity", "C#", "Level Design"],
    link: "https://globalgamejam.org/games/2026/please-take-one-8",
  },
  {
    id: "Example",
    slotLabel: "Example",
    category: "Example",
    title: "Example",
    desc: "Example",
    highlights: ["Example", "Example", "Example"],
    image: "", // Optional: e.g. "assets/room-draft.gif"
    tags: ["Example"],
    link: "", // Optional: GitHub or Itch.io URL
  },
];

// --- 2. INVENTORY UI BUILDER ---
function inventoryUI(projects) {
  const first = projects[0];

  const slotButtons = projects
    .map(
      (p, index) => `
    <button 
      type="button" 
      class="inv-slot-btn ${index === 0 ? "active" : ""}" 
      data-proj-id="${p.id}"
    >
      <span class="inv-slot-cat">${p.category}</span>
      <span class="inv-slot-name">${p.slotLabel}</span>
    </button>
  `,
    )
    .join("");

  return `
    <div class="inv-container">
      <!-- LEFT SIDE: Inventory Slot Buttons -->
      <div class="inv-sidebar" role="tablist" aria-label="Portfolio Inventory">
        <div class="inv-sidebar-header">INVENTORY // ITEMS (${projects.length})</div>
        ${slotButtons}
      </div>

      <!-- RIGHT SIDE: Item / Project Inspector -->
      <div class="inv-inspector" id="inv-inspector-pane">
        ${renderInspectorContent(first)}
      </div>
    </div>
  `;
}

export function renderInspectorContent(p) {
  return `
    <h3>${p.title}</h3>

    <div style="
      width: 100%;
      overflow: visible;
      background: #111827;
    ">
      <img
        src="${p.image}"
        alt="${p.title}"
        style="
          display: block;
          width: 100%;
          height: auto;
          object-fit: contain;
        "
      />
    </div>

    <p>${p.desc}</p>
  `;
}

// Helper to generate portfolio cards HTML automatically
function generatePortfolioHTML() {
  const cardsHTML = portfolioProjects
    .map(
      (project) => `
    <div class="mini-card">
      ${project.mediaUrl ? `<img src="${project.mediaUrl}" alt="${project.title}" style="width: 100%; border-radius: 6px; margin-bottom: 0.75rem;" />` : ""}
      <h4>${project.title}</h4>
      <p style="font-size: 0.85rem; color: #657285; margin-bottom: 0.75rem;">${project.description}</p>
      <div class="skill-tags">
        ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
      </div>
    </div>
  `,
    )
    .join("");

  return `
    <h3>Selected Works & Technical Prototypes</h3>
    <div class="project-card-grid">
      ${cardsHTML}
    </div>
  `;
}

// --- BUILDINGS & MODAL CONTENT ---
export const buildingsData = [
  {
    id: "tavern",
    name: "The Tavern (About me)",
    color: 0x475569, // Grey building block placeholder
    pos: { x: -16, z: -10 },
    size: { w: 6, h: 5, d: 6 },
    content: `
<div class="mod-block">
  <span class="eyebrow">01 // ABOUT ME</span>
  <h3>A Little About Me</h3>

  <p>
    Hey there! Welcome to my corner of the world.
    I'm an aspiring Technical Artist, UI/UX Designer, and Game Developer.
  </p>

  <p>
    I love bridging the gap between visual aesthetics,
    player experience, and technical implementation.
    Whether I'm designing an interface, experimenting with
    shaders, or developing gameplay systems, I enjoy bringing
    creative ideas to life through both design and code.
  </p>

  <p>
    When I'm not working on a game or dreaming up my next
    big idea, you'll most likely find me spending time
    with my pets or doing a craft!
  </p>

  <div class="skill-tags">
    <span>Technical Art</span>
    <span>UI / UX Design</span>
    <span>Game Development</span>
    <span>Creative Problem Solving</span>
  </div>
</div>

`,
  },

  {
    id: "gallery",
    name: "The Gallery (Portfolio)",
    color: 0x475569,
    pos: { x: 16, z: -10 },
    size: { w: 6, h: 5, d: 6 },
    content: inventoryUI(portfolioProjects),
  },
  {
    id: "guild",
    name: "The Guild Hall (Resume)",
    color: 0x475569,
    pos: { x: -16, z: -25 },
    size: { w: 6, h: 5, d: 6 },

    content: `
  <div class="mod-block">

    <span class="eyebrow">GUILD RECORDS // PLAYER PROFILE</span>

    <h3>Adventurer's Resume</h3>

    <p>
      Welcome to the Forge!
      Here you can review my experience, education,
      skills, and qualifications.
    </p>

    <div class="skill-tags">
      <span>Game Development</span>
      <span>Technical Art</span>
      <span>UI / UX Design</span>
    </div>

    <div class="resume-actions">

      <a
        href="assets/Resume.pdf"
        target="_blank"
        rel="noopener"
        class="mod-btn"
      >
        View Resume ↗
      </a>

      <a
        href="assets/Resume.pdf"
        download="AstroSqueaks-Resume.pdf"
        class="mod-btn resume-download"
      >
        Download Resume ↓
      </a>

    </div>

    <div class="resume-preview">
      <iframe
        src="assets/Resume.pdf"
        title="My Resume"
        width="100%"
        height="600"
      ></iframe>
    </div>

  </div>
`,
  },
  {
    id: "quests",
    name: "The Quest Board (Dev Log)",
    color: 0x475569,
    pos: { x: 16, z: -25 },
    size: { w: 6, h: 5, d: 6 },
    content: `
    <div class="mod-block" style="text-align: center; padding: 2rem;">

      <span class="eyebrow">⚒️ BUILDING NOTICE ⚒️</span>

      <h3 style="margin: 1rem 0;">
        🚧 AREA UNDER DEVELOPMENT 🚧
      </h3>

      <p style="color: #94a3b8; line-height: 1.6;">
        Our workers are busy building this area.
        Come back when the dust settles!
      </p>

      <div class="skill-tags" style="justify-content: center;">
        <span>Work In Progress</span>
        <span>Coming Soon</span>
      </div>

    </div>
  `,
  },

  {
    id: "forge",
    name: "The Forge (Contracting)",
    color: 0x475569,
    pos: { x: 0, z: -40 },
    size: { w: 6, h: 7, d: 6 },
    content: `
        <div class="mod-block" style="text-align: center; padding: 2rem;">

      <span class="eyebrow">⚒️ BUILDING NOTICE ⚒️</span>

      <h3 style="margin: 1rem 0;">
        🚧 AREA UNDER DEVELOPMENT 🚧
      </h3>

      <p style="color: #94a3b8; line-height: 1.6;">
        Our workers are busy building this area.
        Come back when the dust settles!
      </p>

      <div class="skill-tags" style="justify-content: center;">
        <span>Work In Progress</span>
        <span>Coming Soon</span>
      </div>

    </div>
    `,
  },
];

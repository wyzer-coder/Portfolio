// Rendering + interaction logic. Reads content from data.js and icon markup from icons.js.

document.addEventListener("DOMContentLoaded", () => {
  hydrateIconSlots();
  setupNavbar();
  renderFocusAreas();
  renderSkills();
  renderProjects();
  renderJourney();
  renderExperience();
  renderGallery();
  loadGithubRepos();
  setupRevealObserver();
  setupFooter();
});

function hydrateIconSlots(root = document) {
  root.querySelectorAll("[data-icon]").forEach((slot) => {
    slot.innerHTML = icon(slot.dataset.icon);
  });
}

/* ---------- Navbar ---------- */
function setupNavbar() {
  const navbar = document.getElementById("navbar");
  const toggle = document.getElementById("navToggle");
  const toggleIcon = document.getElementById("navToggleIcon");
  const mobile = document.getElementById("navMobile");

  const setToggleIcon = (open) => {
    toggleIcon.innerHTML = icon(open ? "close" : "menu");
  };
  setToggleIcon(false);

  const onScroll = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  let open = false;
  const setOpen = (next) => {
    open = next;
    mobile.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    setToggleIcon(open);
    document.body.style.overflow = open ? "hidden" : "";
  };

  toggle.addEventListener("click", () => setOpen(!open));
  mobile.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
}

/* ---------- Focus areas ---------- */
function renderFocusAreas() {
  const grid = document.getElementById("focusAreasGrid");
  grid.innerHTML = focusAreas
    .map(
      (area, index) => `
      <div class="reveal" style="transition-delay:${index * 60}ms">
        <div class="focus-card card-glass">
          <div class="icon-wrap">${icon(area.icon)}</div>
          <h3>${area.title}</h3>
          <p>${area.description}</p>
        </div>
      </div>`,
    )
    .join("");
}

/* ---------- Skills ---------- */
function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  grid.innerHTML = skillCategories
    .map(
      (group, index) => `
      <div class="reveal" style="transition-delay:${index * 60}ms">
        <div class="skill-card card-glass">
          <h3>${group.category}</h3>
          <div class="tag-list">
            ${group.skills.map((skill) => `<span class="tag">${skill}</span>`).join("")}
          </div>
        </div>
      </div>`,
    )
    .join("");
}

/* ---------- Projects ---------- */
let activeFilter = "All";

function renderProjects() {
  const filterBar = document.getElementById("projectFilters");
  filterBar.innerHTML = projectFilters
    .map(
      (f) =>
        `<button type="button" class="filter-btn${f.value === activeFilter ? " active" : ""}" data-filter="${f.value}">${f.label}</button>`,
    )
    .join("");

  filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      renderProjects();
      renderProjectGrid();
    });
  });

  renderProjectGrid();
}

function renderProjectGrid() {
  const grid = document.getElementById("projectGrid");
  const visible = activeFilter === "All" ? projects : projects.filter((p) => p.category === activeFilter);

  grid.innerHTML = visible
    .map((project, index) => {
      const githubLink = project.github
        ? `<a href="${project.github}" target="_blank" rel="noreferrer">${icon("github")} GitHub</a>`
        : `<span class="disabled">${icon("github")} GitHub</span>`;
      const demoLink = project.demo
        ? `<a href="${project.demo}" target="_blank" rel="noreferrer">${icon("externalLink")} Live Demo</a>`
        : `<span class="disabled">${icon("externalLink")} Live Demo</span>`;

      return `
        <div class="reveal" style="transition-delay:${index * 60}ms">
          <div class="project-card ${project.isPlaceholder ? "card-dashed" : "card-glass"}">
            <div class="project-card-top">
              <span class="eyebrow">${project.category}</span>
              ${project.isPlaceholder ? '<span class="badge">Placeholder</span>' : ""}
            </div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="tech-list">
              ${project.tech.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
            </div>
            <div class="project-links">${githubLink}${demoLink}</div>
          </div>
        </div>`;
    })
    .join("");

  setupRevealObserver(grid);
}

/* ---------- Learning journey ---------- */
function renderJourney() {
  const list = document.getElementById("journeyList");
  list.innerHTML = journeyStages
    .map(
      (stage, index) => `
      <div class="reveal timeline-item" style="transition-delay:${index * 100}ms">
        <span class="timeline-dot"></span>
        <div class="timeline-half content">
          <div class="timeline-card card-glass">
            <span class="eyebrow">${stage.label}</span>
            <h3>${stage.title}</h3>
            <p>${stage.description}</p>
          </div>
        </div>
        <div class="timeline-half"></div>
      </div>`,
    )
    .join("");
}

/* ---------- Experience ---------- */
function renderExperience() {
  const list = document.getElementById("experienceList");
  list.innerHTML = experienceEntries
    .map(
      (entry) => `
      <div class="reveal">
        <div class="experience-card ${entry.isPlaceholder ? "card-dashed" : "card-glass"}">
          <div class="experience-top">
            <h3>${entry.title} <span class="org">— ${entry.organizer}</span></h3>
            ${entry.isPlaceholder ? '<span class="badge">Details pending</span>' : ""}
          </div>
          <p>${entry.description}</p>
          <dl class="experience-meta">
            <div><dt>Date</dt><dd>${entry.date ?? "—"}</dd></div>
            <div><dt>Team</dt><dd>${entry.team ?? "—"}</dd></div>
            <div><dt>Role</dt><dd>${entry.role ?? "—"}</dd></div>
            <div><dt>Project</dt><dd>${entry.project ?? "—"}</dd></div>
          </dl>
        </div>
      </div>`,
    )
    .join("");
}

/* ---------- Creative tech gallery ---------- */
function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  grid.innerHTML = creativeTechGallery
    .map(
      (item, index) => `
      <div class="reveal" style="transition-delay:${index * 60}ms">
        <div class="gallery-item card-dashed">
          <span>${item.title}</span>
        </div>
      </div>`,
    )
    .join("");
}

/* ---------- GitHub live repos ---------- */
function loadGithubRepos() {
  const container = document.getElementById("repoContainer");
  container.innerHTML = `
    <div class="repo-grid">
      ${Array.from({ length: 3 }).map(() => '<div class="repo-skeleton"></div>').join("")}
    </div>`;

  fetch(`https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=6`)
    .then((res) => {
      if (!res.ok) throw new Error(`GitHub API responded with ${res.status}`);
      return res.json();
    })
    .then((data) => {
      const repos = data.filter((repo) => !repo.fork);
      if (repos.length === 0) {
        container.innerHTML = `<div class="gh-fallback card-dashed">No public repositories yet — check back soon.</div>`;
        return;
      }
      container.innerHTML = `
        <div class="repo-grid">
          ${repos
            .map(
              (repo, index) => `
              <div class="reveal" style="transition-delay:${index * 60}ms">
                <a class="repo-card card-glass" href="${repo.html_url}" target="_blank" rel="noreferrer">
                  <div class="repo-card-top">
                    <h3>${repo.name}</h3>
                    ${repo.stargazers_count > 0 ? `<span class="repo-stars">★ ${repo.stargazers_count}</span>` : ""}
                  </div>
                  <p>${repo.description ?? "No description provided."}</p>
                  <div class="repo-meta">
                    <span>${repo.language ?? "—"}</span>
                    <span>Updated ${formatDate(repo.updated_at)}</span>
                  </div>
                </a>
              </div>`,
            )
            .join("")}
        </div>`;
      setupRevealObserver(container);
    })
    .catch(() => {
      container.innerHTML = `
        <div class="gh-fallback card-dashed">
          Couldn't load live repository data right now — visit the GitHub profile directly using the button above.
        </div>`;
    });
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

/* ---------- Scroll reveal ---------- */
function setupRevealObserver(root = document) {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = root.querySelectorAll(".reveal:not(.is-visible)");

  if (prefersReducedMotion) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
  );

  targets.forEach((el) => observer.observe(el));
}

/* ---------- Footer ---------- */
function setupFooter() {
  document.getElementById("footerCopy").textContent =
    `© ${new Date().getFullYear()} ${profile.name}. Built with HTML, CSS & JavaScript.`;
}

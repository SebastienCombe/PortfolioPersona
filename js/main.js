import { projectCategories, projects } from "./data/projects.js";
import { skillGroups } from "./data/skills.js";
import { timelineEntries } from "./data/timeline.js";
import { contactInfo } from "./data/contact.js";
import {
  renderFilters,
  renderProjects,
  renderProjectModal,
  renderLoadout,
  renderTimeline,
  renderContact,
  appendImMessage,
} from "./modules/renderer.js";
import {
  initPersonaCalendar,
  playShatterTransition,
  applyStagger,
  initParallax,
} from "./modules/fx.js";
import { soundFX } from "./modules/soundFX.js";
import { initKeyboardNav, updateHudHints } from "./modules/keyboardNav.js";

const STORAGE_THEME_KEY = "portfolio_persona_theme";

const titleScreenEl = document.getElementById("title-screen");
const pressStartBtn = document.getElementById("press-start-btn");
const titleSfxToggle = document.getElementById("title-sfx-toggle");
const titleSfxStateEl = document.getElementById("title-sfx-state");
const titleThemeToggle = document.getElementById("title-theme-toggle");
const titleThemeNameEl = document.getElementById("title-theme-name");
const replayTitleBtn = document.getElementById("replay-title-btn");

const navButtons = [...document.querySelectorAll(".nav-btn")];
const panels = [...document.querySelectorAll(".view-panel")];
const jumpButtons = [...document.querySelectorAll("[data-jump]")];
const stageEl = document.getElementById("stage");
const themeToggle = document.getElementById("theme-toggle");
const themeNameEl = document.getElementById("theme-name");
const sfxToggle = document.getElementById("sfx-toggle");
const sfxStateEl = document.getElementById("sfx-state");
const hudHintsEl = document.getElementById("hud-hints");

const calendarEl = document.getElementById("persona-calendar");
const shatterOverlayEl = document.getElementById("shatter-transition");
const filtersEl = document.getElementById("projects-filters");
const projectsGridEl = document.getElementById("projects-grid");
const loadoutGridEl = document.getElementById("loadout-grid");
const timelineListEl = document.getElementById("timeline-list");
const contactBoardEl = document.getElementById("contact-board");
const projectModal = document.getElementById("project-modal");
const modalContentEl = document.getElementById("modal-content");

const sections = navButtons.map((btn) => btn.dataset.target);
let currentIndex = 0;
let activeCategory = "all";
let activeEquipIndex = 0;
let focusedProjectIndex = 0;
let titleOpen = true;
let titleExitTimer = null;

const themes = [
  { id: "p5", label: "CRIMSON" },
  { id: "p3", label: "COBALT" },
  { id: "p4", label: "AMBER" },
];
let themeIndex = 0;

function applyTheme(index, withSound = false) {
  themeIndex = ((index % themes.length) + themes.length) % themes.length;
  const theme = themes[themeIndex];
  document.documentElement.dataset.theme = theme.id;
  themeNameEl.textContent = theme.label;
  if (titleThemeNameEl) titleThemeNameEl.textContent = theme.label;

  try {
    localStorage.setItem(STORAGE_THEME_KEY, theme.id);
  } catch {
    // Ignore si le stockage local est désactivé
  }

  if (withSound) soundFX.play("confirm");
}

function restoreSavedTheme() {
  try {
    const savedId = localStorage.getItem(STORAGE_THEME_KEY);
    const savedIdx = themes.findIndex((item) => item.id === savedId);
    if (savedIdx !== -1) applyTheme(savedIdx, false);
  } catch {
    // Garde le thème par défaut
  }
}

function syncSoundUI(isOn) {
  const label = isOn ? "ON" : "OFF";
  sfxStateEl.textContent = label;
  sfxToggle.classList.toggle("is-on", isOn);
  sfxToggle.setAttribute("aria-pressed", String(isOn));

  if (titleSfxStateEl && titleSfxToggle) {
    titleSfxStateEl.textContent = label;
    titleSfxToggle.classList.toggle("is-on", isOn);
    titleSfxToggle.setAttribute("aria-pressed", String(isOn));
  }
}

function dismissTitleScreen() {
  if (!titleOpen || !titleScreenEl) return;
  titleOpen = false;
  clearTimeout(titleExitTimer);

  soundFX.play("start");
  playShatterTransition(shatterOverlayEl);
  titleScreenEl.classList.add("is-exiting");
  document.body.classList.remove("is-title-open");

  titleExitTimer = setTimeout(() => {
    titleScreenEl.hidden = true;
    titleScreenEl.classList.remove("is-exiting");
    stageEl.focus({ preventScroll: true });
  }, 440);
}

function openTitleScreen() {
  if (!titleScreenEl) return;
  clearTimeout(titleExitTimer);
  if (projectModal.open) projectModal.close();

  titleOpen = true;
  titleScreenEl.hidden = false;
  titleScreenEl.classList.remove("is-exiting");
  document.body.classList.add("is-title-open");
  soundFX.play("cancel");
  pressStartBtn?.focus({ preventScroll: true });
}

function getProjectCards() {
  return [...projectsGridEl.querySelectorAll(".project-card")];
}

function syncFocusedProject(scrollIntoView = false) {
  const cards = getProjectCards();
  if (cards.length === 0) return;

  focusedProjectIndex = ((focusedProjectIndex % cards.length) + cards.length) % cards.length;

  cards.forEach((card, idx) => {
    const isFocused = idx === focusedProjectIndex;
    card.classList.toggle("is-kbd-focused", isFocused);
    if (isFocused && scrollIntoView) {
      card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
}

function swapVisiblePanel(targetId) {
  panels.forEach((panel) => {
    const isActive = panel.id === `view-${targetId}`;
    panel.classList.toggle("is-active", isActive);
    panel.hidden = !isActive;
  });

  if (targetId === "projects") {
    focusedProjectIndex = 0;
    applyStagger(projectsGridEl, ".project-card");
    syncFocusedProject(false);
  }
  if (targetId === "loadout") applyStagger(loadoutGridEl, ".equip-slot");
  if (targetId === "parcours") applyStagger(timelineListEl, ".timeline-entry");
}

function activateSection(targetId, updateHash = true, withFX = true) {
  const idx = sections.indexOf(targetId);
  if (idx === -1) return;

  const changed = idx !== currentIndex;
  currentIndex = idx;

  navButtons.forEach((btn) => {
    const isActive = btn.dataset.target === targetId;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  updateHudHints(hudHintsEl, targetId);

  if (updateHash && window.location.hash !== `#${targetId}`) {
    history.pushState(null, "", `#${targetId}`);
  }

  if (withFX && changed) {
    soundFX.play("shatter");
    playShatterTransition(shatterOverlayEl, () => swapVisiblePanel(targetId));
  } else {
    swapVisiblePanel(targetId);
  }
}

function updateProjectsView() {
  focusedProjectIndex = 0;
  renderFilters(filtersEl, projectCategories, activeCategory);
  renderProjects(projectsGridEl, projects, activeCategory);
  applyStagger(projectsGridEl, ".project-card");
  syncFocusedProject(false);
}

function selectEquipSlot(index) {
  const total = skillGroups.length;
  activeEquipIndex = ((index % total) + total) % total;
  renderLoadout(loadoutGridEl, skillGroups, activeEquipIndex);
  soundFX.play("equip");
}

function openProjectModal(projectId) {
  const project = projects.find((item) => item.id === projectId);
  if (!project) return;
  renderProjectModal(modalContentEl, project);
  projectModal.showModal();
  soundFX.play("confirm");
}

function cycleTheme() {
  applyTheme(themeIndex + 1, true);
}

function toggleSound() {
  const isOn = soundFX.toggle();
  syncSoundUI(isOn);
}

async function copyContactEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const feedEl = document.getElementById("im-feed");
  if (!copyBtn) return;

  const email = copyBtn.dataset.email;
  appendImMessage(feedEl, "user", "Je souhaite copier votre adresse email.");
  soundFX.play("confirm");

  try {
    await navigator.clipboard.writeText(email);
    copyBtn.textContent = "EMAIL COPIÉ";
    setTimeout(() => {
      appendImMessage(feedEl, "dev", `Adresse copiée dans le presse-papiers (${email}). Merci pour votre intérêt.`);
      soundFX.play("message");
    }, 180);
    setTimeout(() => {
      copyBtn.textContent = "COPIER L'EMAIL";
    }, 2000);
  } catch {
    appendImMessage(feedEl, "dev", `Voici l'adresse email à copier : ${email}`);
    soundFX.play("message");
  }
}

// Initialisation
restoreSavedTheme();
initPersonaCalendar(calendarEl);
initParallax();
updateProjectsView();
renderLoadout(loadoutGridEl, skillGroups, activeEquipIndex);
renderTimeline(timelineListEl, timelineEntries);
renderContact(contactBoardEl, contactInfo);
updateHudHints(hudHintsEl, sections[currentIndex]);

// Écran titre "PRESS START"
pressStartBtn?.addEventListener("click", dismissTitleScreen);
titleThemeToggle?.addEventListener("click", cycleTheme);
titleSfxToggle?.addEventListener("click", toggleSound);
replayTitleBtn?.addEventListener("click", openTitleScreen);

// Navigation souris + micro-son discret au survol
navButtons.forEach((btn) => {
  btn.addEventListener("mouseenter", () => {
    if (!btn.classList.contains("is-active")) soundFX.play("move");
  });
  btn.addEventListener("click", () => activateSection(btn.dataset.target));
});

jumpButtons.forEach((btn) => {
  btn.addEventListener("click", () => activateSection(btn.dataset.jump));
});

// Filtres projets
filtersEl.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-filter]");
  if (!btn) return;
  activeCategory = btn.dataset.filter;
  updateProjectsView();
  soundFX.play("confirm");
});

// Sélection d'un pôle dans l'écran Compétences
loadoutGridEl.addEventListener("click", (event) => {
  const slotBtn = event.target.closest("[data-equip-index]");
  if (!slotBtn) return;
  selectEquipSlot(Number(slotBtn.dataset.equipIndex));
});

// Synchronisation du curseur projet à la souris + ouverture de la fiche technique
projectsGridEl.addEventListener("mouseover", (event) => {
  const card = event.target.closest(".project-card");
  if (!card) return;
  const idx = getProjectCards().indexOf(card);
  if (idx !== -1 && idx !== focusedProjectIndex) {
    focusedProjectIndex = idx;
    syncFocusedProject(false);
  }
});

projectsGridEl.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-open-project], .project-card");
  if (!trigger) return;
  const projectId = trigger.dataset.openProject || trigger.dataset.projectId;
  if (projectId) openProjectModal(projectId);
});

// Fermeture de la modale
projectModal.addEventListener("click", (event) => {
  if (event.target === projectModal || event.target.closest("[data-close-modal]")) {
    projectModal.close();
  }
});

projectModal.addEventListener("close", () => {
  soundFX.play("cancel");
});

// Action rapide dans la messagerie Contact
contactBoardEl.addEventListener("click", (event) => {
  if (event.target.closest("#copy-email-btn")) {
    copyContactEmail();
  }
});

// Contrôles HUD
themeToggle.addEventListener("click", cycleTheme);
sfxToggle.addEventListener("click", toggleSound);

// Navigation clavier complète
initKeyboardNav({
  isTitleOpen: () => titleOpen,
  dismissTitle: dismissTitleScreen,
  isModalOpen: () => projectModal.open,
  getActiveSection: () => sections[currentIndex],
  stepSection: (delta) => {
    const nextIdx = (currentIndex + delta + sections.length) % sections.length;
    activateSection(sections[nextIdx]);
  },
  goToSectionIndex: (index) => {
    if (sections[index]) activateSection(sections[index]);
  },
  stepProject: (delta) => {
    const cards = getProjectCards();
    if (cards.length === 0) return;
    focusedProjectIndex += delta;
    syncFocusedProject(true);
    soundFX.play("move");
  },
  openFocusedProject: () => {
    const cards = getProjectCards();
    const card = cards[focusedProjectIndex];
    if (card?.dataset.projectId) openProjectModal(card.dataset.projectId);
  },
  cycleFilter: () => {
    const currentCatIdx = projectCategories.findIndex((c) => c.id === activeCategory);
    const nextCat = projectCategories[(currentCatIdx + 1) % projectCategories.length];
    activeCategory = nextCat.id;
    updateProjectsView();
    soundFX.play("confirm");
  },
  stepEquip: (delta) => {
    selectEquipSlot(activeEquipIndex + delta);
  },
  triggerCopyEmail: copyContactEmail,
  cycleTheme,
  toggleSound,
});

// Synchronisation URL initiale et boutons Précédent/Suivant du navigateur
function syncFromHash(withFX = false) {
  const hashId = window.location.hash.replace("#", "") || "start";
  if (sections.includes(hashId)) {
    activateSection(hashId, false, withFX);
  }
}

window.addEventListener("hashchange", () => syncFromHash(true));

const initialHash = window.location.hash.replace("#", "");
if (initialHash && initialHash !== "start" && sections.includes(initialHash)) {
  titleOpen = false;
  if (titleScreenEl) titleScreenEl.hidden = true;
  activateSection(initialHash, false, false);
} else {
  document.body.classList.add("is-title-open");
  syncFromHash(false);
}

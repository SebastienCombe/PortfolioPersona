const HUD_HINTS_BY_SECTION = {
  start: [
    { keys: ["↑", "↓"], label: "Menu" },
    { keys: ["1-5"], label: "Sections" },
    { keys: ["T"], label: "Thème" },
    { keys: ["M"], label: "Son" },
  ],
  projects: [
    { keys: ["↑", "↓"], label: "Menu" },
    { keys: ["←", "→"], label: "Projets" },
    { keys: ["↵"], label: "Fiche projet" },
    { keys: ["F"], label: "Filtre" },
  ],
  loadout: [
    { keys: ["↑", "↓"], label: "Menu" },
    { keys: ["←", "→"], label: "Compétences" },
    { keys: ["T"], label: "Thème" },
    { keys: ["M"], label: "Son" },
  ],
  parcours: [
    { keys: ["↑", "↓"], label: "Menu" },
    { keys: ["1-5"], label: "Sections" },
    { keys: ["T"], label: "Thème" },
    { keys: ["M"], label: "Son" },
  ],
  contact: [
    { keys: ["↑", "↓"], label: "Menu" },
    { keys: ["C"], label: "Copier email" },
    { keys: ["T"], label: "Thème" },
    { keys: ["M"], label: "Son" },
  ],
};

export function updateHudHints(container, sectionId) {
  if (!container) return;
  const hints = HUD_HINTS_BY_SECTION[sectionId] || HUD_HINTS_BY_SECTION.start;

  container.innerHTML = hints
    .map((hint) => {
      const keysMarkup = hint.keys.map((key) => `<kbd>${key}</kbd>`).join(" ");
      return `<span>${keysMarkup} ${hint.label}</span>`;
    })
    .join("");
}

export function initKeyboardNav(actions) {
  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (actions.isModalOpen()) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;

    const key = event.key;
    const lower = key.toLowerCase();

    if (actions.isTitleOpen()) {
      if (key === "Enter" || key === " ") {
        const focusedId = document.activeElement?.id;
        if (focusedId === "title-sfx-toggle" || focusedId === "title-theme-toggle") return;
        event.preventDefault();
        actions.dismissTitle();
      } else if (lower === "t") {
        event.preventDefault();
        actions.cycleTheme();
      } else if (lower === "m") {
        event.preventDefault();
        actions.toggleSound();
      }
      return;
    }

    const activeSection = actions.getActiveSection();

    if (key === "ArrowDown" || lower === "s") {
      event.preventDefault();
      actions.stepSection(1);
      return;
    }

    if (key === "ArrowUp" || lower === "z") {
      event.preventDefault();
      actions.stepSection(-1);
      return;
    }

    if (key >= "1" && key <= "5") {
      actions.goToSectionIndex(Number(key) - 1);
      return;
    }

    if (key === "ArrowRight" || lower === "d") {
      if (activeSection === "projects") {
        event.preventDefault();
        actions.stepProject(1);
      } else if (activeSection === "loadout") {
        event.preventDefault();
        actions.stepEquip(1);
      }
      return;
    }

    if (key === "ArrowLeft" || lower === "q") {
      if (activeSection === "projects") {
        event.preventDefault();
        actions.stepProject(-1);
      } else if (activeSection === "loadout") {
        event.preventDefault();
        actions.stepEquip(-1);
      }
      return;
    }

    if (key === "Enter" && activeSection === "projects") {
      const focusedTag = document.activeElement?.tagName;
      if (focusedTag !== "BUTTON" && focusedTag !== "A") {
        event.preventDefault();
        actions.openFocusedProject();
      }
      return;
    }

    if (lower === "f" && activeSection === "projects") {
      event.preventDefault();
      actions.cycleFilter();
      return;
    }

    if (lower === "c" && activeSection === "contact") {
      event.preventDefault();
      actions.triggerCopyEmail();
      return;
    }

    if (lower === "t") {
      event.preventDefault();
      actions.cycleTheme();
      return;
    }

    if (lower === "m") {
      event.preventDefault();
      actions.toggleSound();
    }
  });
}

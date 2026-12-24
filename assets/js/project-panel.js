(() => {
  const panel = document.getElementById("project-panel");
  if (!panel?.showModal) return;

  const content = panel.querySelector(".project-panel-content");
  const expand = panel.querySelector("[data-expand]");
  const templates = new Map();
  for (const template of document.querySelectorAll("template[data-project-url]")) {
    templates.set(template.dataset.projectUrl, template);
  }

  function setFullScreen(full) {
    panel.classList.toggle("is-full", full);
    expand.querySelector("span").textContent = full ? "Side view" : "Full screen";
    expand.querySelector("i").className = full ? "fa-solid fa-compress" : "fa-solid fa-expand";
  }

  // Keep direct project URLs available for new tabs, bookmarks and browsers without dialog support.
  for (const link of document.querySelectorAll('[role="main"] a[href]')) {
    const template = templates.get(link.getAttribute("href"));
    if (!template) continue;
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      content.replaceChildren(template.content.cloneNode(true));
      setFullScreen(false);
      panel.showModal();
      content.scrollTop = 0;
    });
  }

  expand.addEventListener("click", () => setFullScreen(!panel.classList.contains("is-full")));
  panel.querySelector("[data-close]").addEventListener("click", () => panel.close());
  panel.addEventListener("click", (event) => {
    if (event.target === panel && event.clientX < panel.getBoundingClientRect().left) panel.close();
  });
  panel.addEventListener("close", () => {
    if (!panel.open) content.replaceChildren();
  });
})();

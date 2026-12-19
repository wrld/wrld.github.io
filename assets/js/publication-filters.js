const publications = document.getElementById("publications");

if (publications) {
  const controls = publications.querySelector(".publication-controls");
  const buttons = controls.querySelectorAll("[data-publication-filter]");
  const count = controls.querySelector(".publication-count");
  const papers = publications.querySelectorAll(".publication");
  const total = papers.length;

  function showPublications(selectedButton) {
    const filter = selectedButton.dataset.publicationFilter;
    let visible = 0;

    for (const paper of papers) {
      const featured = filter === "featured" && paper.hasAttribute("data-featured");
      const topicMatches = paper.dataset.topics.split(" ").includes(filter);
      paper.hidden = !(filter === "all" || featured || topicMatches);
      if (!paper.hidden) visible += 1;
    }

    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button === selectedButton));
    }

    count.textContent = filter === "all"
      ? `${total} ${total === 1 ? "paper" : "papers"}`
      : `${visible} of ${total} ${total === 1 ? "paper" : "papers"}`;
  }

  for (const button of buttons) {
    button.addEventListener("click", () => showPublications(button));
  }

  for (const button of publications.querySelectorAll(".publication-abstract-toggle")) {
    const details = document.getElementById(button.getAttribute("aria-controls"));
    const summary = details.querySelector("summary");
    const updateExpanded = () => button.setAttribute("aria-expanded", String(details.open));

    button.addEventListener("click", () => {
      details.open = !details.open;
      updateExpanded();
    });
    details.addEventListener("toggle", updateExpanded);
    updateExpanded();
    summary.hidden = true;
    button.hidden = false;
  }

  showPublications(controls.querySelector('[data-publication-filter="all"]'));
  controls.hidden = false;
}

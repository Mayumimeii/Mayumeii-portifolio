document.addEventListener("DOMContentLoaded", () => {
  const links = (typeof MAYUMEII_LINKS === "object" && MAYUMEII_LINKS) ? MAYUMEII_LINKS : {};
  document.querySelectorAll("[data-link]").forEach((element) => {
    const key = element.dataset.link;
    const destination = (links[key] || "").trim();

    if (destination) {
      element.href = destination;
      if (!destination.startsWith("mailto:")) {
        element.target = "_blank";
        element.rel = "noopener noreferrer";
      }
      element.removeAttribute("aria-disabled");
      element.classList.remove("is-unavailable");
    } else {
      element.href = "#";
      element.setAttribute("aria-disabled", "true");
      element.classList.add("is-unavailable");
      element.addEventListener("click", (event) => event.preventDefault());
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const { localize, translate, languageUrl } = window.SITE_I18N;
  const projectBase = new URL("projects/", document.baseURI);

  document.querySelectorAll("[data-project-category]").forEach((container) => {
    const projects = Object.entries(window.PROJECTS)
      .filter(([, project]) => project.overview?.category === container.dataset.projectCategory)
      .filter(([, project]) => project.overview.order != null)
      .sort(([, first], [, second]) => first.overview.order - second.overview.order);

    projects.forEach(([id, project]) => {
      const card = document.createElement("div");
      card.className = "card";
      card.dataset.project = id;
      const overview = project.overview;
      const name = localize(project.name);

      if (overview.showStatus) {
        const status = document.createElement("div");
        status.className = "statusbanner";
        status.textContent = localize(project.status);
        card.appendChild(status);
      }
      if (project.icon) {
        const icon = document.createElement("img");
        icon.className = "cardProjectIcon";
        icon.src = new URL(project.icon, projectBase).href;
        icon.alt = translate("project.icon", { name });
        card.appendChild(icon);
      }
      if (overview.image) {
        const image = document.createElement("img");
        image.className = "image";
        image.src = new URL(overview.image, projectBase).href;
        image.alt = name;
        card.appendChild(image);
      } else {
        const placeholder = document.createElement("div");
        placeholder.className = "placeholder";
        placeholder.textContent = translate("project.noImage");
        card.appendChild(placeholder);
      }

      const info = document.createElement("div");
      info.className = "infos";
      const heading = document.createElement("h3");
      heading.textContent = name;
      const technology = document.createElement("div");
      technology.className = "tech";
      technology.textContent = `${translate(`project.${overview.techLabel}`)}: ${localize(project.tech)}`;
      const description = document.createElement("p");
      description.className = "muted";
      description.textContent = localize(project.description);
      const actions = document.createElement("div");
      actions.className = "actions";

      if (overview.showDetails) {
        const details = document.createElement("a");
        details.className = "details";
        details.href = languageUrl(`projects/project.html?project=${encodeURIComponent(id)}`);
        details.textContent = translate("project.details");
        actions.appendChild(details);
      }
      if (overview.externalUrl) {
        const external = document.createElement("a");
        external.className = "liveLink";
        external.href = overview.externalUrl;
        external.target = "_blank";
        external.rel = "noreferrer";
        external.textContent = translate(`project.${overview.externalLabel}`);
        actions.appendChild(external);
      }
      info.append(heading, technology, description, actions);
      card.appendChild(info);
      container.appendChild(card);
    });
  });
});

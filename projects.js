const projectList = document.querySelector("#project-list");
const projectTemplate = document.querySelector("#project-template");
const projectStatus = document.querySelector("#project-status");

async function showProjects() {
  const response = await fetch("projects.json");
  if (!response.ok) throw new Error("Project catalog request failed");

  const projects = await response.json();
  const visible = projects.filter(project => project.published === true);
  const entries = visible.map(project => {
    const entry = projectTemplate.content.cloneNode(true);
    const link = entry.querySelector(".project-link");
    const figure = entry.querySelector("figure");

    const repository = project.repo.includes("/") ? project.repo : `Albenni/${project.repo}`;
    link.href = `https://github.com/${repository.split("/").map(encodeURIComponent).join("/")}`;
    if (project.path) {
      link.href += `/blob/main/${project.path.split("/").map(encodeURIComponent).join("/")}`;
    }
    link.textContent = project.title;
    link.setAttribute("aria-label", `${project.title} on GitHub`);
    entry.querySelector(".project-meta").textContent = `${project.topic} · ${project.year}`;
    entry.querySelector(".project-description").textContent = project.description;

    if (project.figure) {
      const figureLink = figure.querySelector(".figure-link");
      const image = figure.querySelector(".figure-image");
      image.src = project.figure.src;
      image.alt = project.figure.alt;
      if (project.figure.width && project.figure.height) {
        image.width = project.figure.width;
        image.height = project.figure.height;
      }
      if (project.figure.position) {
        image.style.objectFit = "cover";
        image.style.objectPosition = project.figure.position;
      }
      figureLink.href = image.src;
      figureLink.setAttribute("aria-label", `Full-size figure for ${project.title}`);
      figure.querySelector("figcaption span").textContent = project.figure.caption;
      if (project.figure.credit) {
        const credit = figure.querySelector(".figure-credit");
        credit.src = project.figure.credit.src;
        credit.alt = project.figure.credit.alt;
        credit.hidden = false;
      }
      figure.hidden = false;
    } else {
      figure.remove();
    }

    return entry;
  });

  projectList.replaceChildren(...entries);
  if (visible.length === 0) projectStatus.textContent = "The project list is currently empty.";
}

showProjects().catch(() => {
  projectStatus.textContent = "The project list is unavailable. The GitHub link has the full repository list.";
});

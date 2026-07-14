// Builds and injects the Projects section

const projectsContainer = document.querySelector("#projects");

const projectsArray = [
  {
    name: "Paw Watch",
    description:
      "Full stack capstone application for reuniting lost and found pets, featuring user authentication, image handling, and searchable listings.",
    tech: "Next.js | Tailwind CSS | Django | REST API",
    githubUrl: "cmdrumright/paw-watch",
  },
  {
    name: "Rare Publishing",
    description:
      "Team-built publishing platform completed in a simulated Agile/Scrum environment, coordinating feature delivery through GitHub project boards and issue tracking.",
    tech: "React | Bulma | Python | SQLite",
    githubUrl: "NSS-Day-Cohort-79/Rare-for-Python-client-mldbax",
  },
];

let projectsHTML = `
  <h3 class="is-size-4 has-text-weight-semibold">Projects</h3>
  <hr class="mt-2 mb-2" />
`;

projectsHTML += projectsArray
  .map((project) => {
    return `
      <div class="entry">
        <p class="has-text-weight-bold is-size-7">${project.name}</p>
        <p class="is-size-7">${project.description}</p>
        <p class="is-size-7 meta">${project.tech}</p>
        <span class="icon-text is-size-7">
          <span class="icon ml-0 mr-1"><i class="fab fa-github"></i></span>
          <span>
            <a href="https://github.com/${project.githubUrl}">github.com/${project.githubUrl}</a>
          </span>
        </span>
      </div>
    `;
  })
  .join("");

projectsContainer.innerHTML = projectsHTML;

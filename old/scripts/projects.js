// script to build and set html for projects section

const projectsContainer = document.querySelector("#projects");

const projectsArray = [
  {
    name: "Paw Watch",
    description:
      "NSS software developement full stack capstone app for lost and found pets",
    tech: "NextJS | Tailwind | Django",
    githubUrl: "cmdrumright/paw-watch",
  },
  {
    name: "Rare Publishing",
    description:
      "NSS full stack software developement group project simulating an agile scrum environment working on a publishing platform.",
    tech: "React | Bulma | python | sqlite",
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
                <div class="container">
                    <p class="has-text-weight-bold">${project.name}</p>
                    <p class="is-size-7">
                        ${project.description}
                    </p>
                    <p class="is-size-7">
                        ${project.tech}
                    </p>
                    <span class="icon-text">
                        <span class="icon ml-0 mr-0">
                            <i class="fab fa-github"></i>
                        </span>
                        <span>
                            <a class="pl-0" href="http://github.com/${project.githubUrl}">
                                ${project.githubUrl}
                            </a>
                        </span>
                    </span>
                </div>
`;
  })
  .join("");

projectsContainer.innerHTML = projectsHTML;

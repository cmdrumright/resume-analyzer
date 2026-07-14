// Builds and injects the Technical Experience section (bootcamp software work)

const technicalContainer = document.querySelector("#technical-experience");

const technicalArray = [
  {
    date: "Nov 2025 - May 2026",
    title: "Software Developer",
    company: "Nashville Software School",
    description:
      "Intensive full-time software development bootcamp focused on full stack fundamentals and problem solving, with the second half executed in a simulated company environment using Scrum methodology.",
    items: [
      "Built single-page applications in vanilla JavaScript and with the React framework, applying object-oriented programming fundamentals daily",
      "Developed server-rendered web applications and RESTful APIs with Django and Django REST Framework",
      "Modeled, retrieved, and stored application data using SQLite",
      "Wrote automated tests with Python's unittest framework",
      "Managed source control and collaboration with Git and GitHub, including project boards and issue tracking",
      "Designed solutions through whiteboarding and wireframing before implementation",
    ],
  },
];

const renderEntry = (experience) => {
  const itemsHTML = experience.items
    .map((item) => `<li class="is-size-7">${item}</li>`)
    .join("");
  return `
    <div class="entry">
      <p class="has-text-weight-bold is-size-7">${experience.title} @ ${experience.company}</p>
      <p class="is-size-7 meta">${experience.date}</p>
      <p class="is-size-7">${experience.description}</p>
      <ul class="tight">${itemsHTML}</ul>
    </div>
  `;
};

technicalContainer.innerHTML =
  `
    <h3 class="is-size-4 has-text-weight-semibold">Technical Experience</h3>
    <hr class="mt-2 mb-2" />
  ` + technicalArray.map(renderEntry).join("");

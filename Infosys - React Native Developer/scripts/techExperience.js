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
      "Delivered features across the full development life cycle, translating requirements into working single-page applications in JavaScript and React",
      "Integrated new features and updates into existing applications while maintaining stability",
      "Developed server-rendered web applications and RESTful APIs with Django and Django REST Framework",
      "Implemented test strategies with Python's unittest framework and coordinated bug fixes to uphold quality standards",
      "Participated in code reviews and maintained code repositories using Git and GitHub, with project boards and issue tracking",
      "Facilitated design discussions and documented design decisions through whiteboarding and wireframing before implementation",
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

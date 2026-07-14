// script to build and set html for experience section

const experienceContainer = document.querySelector("#technical-experience");

const experienceArray = [
  {
    date: "Nov 2025 - May 2026",
    title: "Software Developer",
    company: "Nashville Software School",
    description:
      "Intensive full‐time software development bootcamp focusing on full stack development fundamentals and problem solving. The final half of the program executed in a simulated company environment with Scrum methodology.",
    items: [
      "Daily hands on application of OOP fundamentals through group and individual projects",
      "Created single page applications in JavaScript, as well as in the React framework",
      "Project management/tracking with GitHub project boards and issue tracking",
      "Source code/version control with Git/GitHub",
      "Solution Design: white‑boarding and wireframes",
      "Leveraged Django for creating and editing server‑generated web applications",
      "Created RESTful API’s with Django REST framework",
      "Retrieved and stored database information with SQLite",
      "Practiced testing with Python’s unit test framework",
    ],
  },
];

let experienceHTML = `
                <h3 class="is-size-4 has-text-weight-semibold">Technical Experience</h3>
                <hr class="mt-2 mb-2" />
`;

experienceHTML += experienceArray
  .map((experience) => {
    const itemsHTML = experience.items
      .map((item) => {
        return `
            <li class="is-size-7">${item}</li>
        `;
      })
      .join("");
    return `
                <div class="container">
                    <p class="is-size-7">${experience.date}</p>
                    <p class="has-text-weight-bold">${experience.title} @ ${experience.company}</p>
                    <p class="is-size-7">
                        ${experience.description}
                    </p>
                    <div class="content">
                        <ul class="mt-2 ml-5">
                            ${itemsHTML}
                        </ul>
                    </div>
                </div>
`;
  })
  .join("");

experienceContainer.innerHTML = experienceHTML;

// script to build and set html for experience section

const experienceContainer = document.querySelector("#experience");

const experienceArray = [
  {
    date: "Apr 2022 - Present",
    title: "Partner",
    company: "BRB Feeder",
    description: "",
    items: [
      "Helped develop a new type of honey bee feeder using an innovative approach to controlling feed rate",
      "Used various 3D modeling softwares to design and develop 3D printable parts",
      "Tested various 3D printers and print settings to produce consitent high quality parts",
      "Set up and managed computers and Office 365 accounts for business operations",
      "Used webhosting platform to create ecommerce website and handle online sales",
    ],
  },
];

let experienceHTML = `
                <h3 class="is-size-4 has-text-weight-semibold">Experience</h3>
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

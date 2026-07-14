// script to build and set html for experience section

const experienceContainer = document.querySelector("#experience-cont");

const experienceArray = [
  {
    date: "Aug 2019 - Apr 2022",
    title: "IT Administrator",
    company: "Automation NTH",
    description: "",
    items: [
      "Lead IT efforts to support the company's technological needs",
      "Planned and implemented IT roadmap to align with company needs",
      "Developed IT policies and conducted audits of IT procedures",
      "Oversaw installation of new network and building security systems at new locations",
      "Planned and implemented staged relocation of IT assets to reduce interruption to business continuity",
      "Reduced computer setup and maintenance overhead by implementing Windows Autopilot and Intune}	",
      "Streamlined management of user accounts through automated messages and PowerShell scripts",
      "Improved tracking and prioritization of IT tasks with Microsoft Planner",
      "Enhanced information security through implementation of MFA, SSO, Mail Filtering, Antivirus, and Training ",
      "Increased data retention by implementing backup software and disaster recovery procedures",
      "Reduced downtime by implementing server monitoring, logging, and alerts",
    ],
  },
  {
    date: "Feb 2019 - Aug 2019",
    title: "Senior Design Engineer/ IT Support",
    company: "Automation NTH",
    description: "",
    items: [
      "Created and updated design tools and macros to reduce overhead",
      "Set up computers and user accounts",
      "Monitored and maintained windows servers, file backups, and printers",
      "Supported the company's technological needs",
      "Conducted design reviews to ensure quality and accuracy of electrical drawings and design calculations",
    ],
  },
  {
    date: "Feb 2018 - Feb 2019",
    title: "Controls Engineer",
    company: "Automation NTH",
    description: "",
    items: [
      "Created and updated design tools and macros to reduce overhead",
      "Set up computers and user accounts",
      "Monitored and maintained Windows servers, file backups, and printers",
      "Supported the company's technological needs",
      "Assisted with the install, setup, and debug of industrial machines",
      "Perform service calls to diagnose and correct machine malfunctions",
      "Lead the creation and implemented of design processes and standards for industrial control panels",
      "Completed and checked controls designs for accuracy and compliance with specifications and standards",
    ],
  },
  {
    date: "Sep 2012 - Feb 2018",
    title: "Controls Design Engineer",
    company: "Automation NTH",
    description: "",
    items: [
      "Created and updated design tools and macros to reduce overhead",
      "Set up computers and user accounts",
      "Monitored and maintained Windows servers, file backups, and printers",
      "Assisted with the install, setup, and debug of industrial machines",
      "Performed service calls to diagnose and correct machine malfunctions",
      "Lead the creation and implementation of design processes and standards for industrial control panels",
      "Created and modified PLC, robot, and HMI programs based on customer specifications and templates",
      "Completed and checked controls designs for accuracy and compliance with specifications and standards",
    ],
  },
];

let experienceHTML = `
                <h3 class="is-size-4 has-text-weight-semibold">Experience Continued</h3>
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

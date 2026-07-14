// Builds and injects the professional Experience section (reverse chronological)

const experienceContainer = document.querySelector("#experience");

const experienceArray = [
  {
    date: "Apr 2022 - Present",
    title: "Partner",
    company: "BRB Feeder",
    description:
      "Co-founded a small business developing a novel honey bee feeder with an innovative approach to controlling feed rate.",
    items: [
      "Designed and developed 3D-printable parts using multiple 3D modeling applications",
      "Tuned 3D printers and print settings to produce consistent, high-quality parts",
      "Built and managed an e-commerce website to handle online sales",
      "Set up and administered computers and Microsoft 365 accounts for business operations",
    ],
  },
  {
    date: "Sep 2012 - Apr 2022",
    title: "IT Administrator / Controls Engineer",
    company: "Automation NTH",
    description:
      "Progressed from Controls Design Engineer to IT Administrator over ten years, leading IT operations and industrial controls design.",
    items: [
      "Led IT strategy and roadmap planning to align technology with company needs, developing IT policies and conducting procedural audits",
      "Reduced setup and maintenance overhead by deploying Windows Autopilot and Intune for automated device management",
      "Strengthened information security by implementing MFA, SSO, mail filtering, antivirus, and staff training",
      "Enhanced system reliability with server monitoring, logging, and alerting, plus backup and disaster recovery procedures, and recommended preventive measures to reduce downtime",
      "Oversaw installation of network and building security systems and planned staged relocation of IT assets to minimize business disruption",
      "Automated user account management with PowerShell scripts and streamlined task tracking with Microsoft Planner",
      "Created and modified PLC, robot, and HMI programs for industrial machines based on customer specifications",
      "Led the creation of design processes and standards for industrial control panels, documenting and checking designs for accuracy and compliance",
      "Resolved production issues through on-site service calls to diagnose and correct machine malfunctions, and built design tools and macros that reduced engineering overhead",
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

experienceContainer.innerHTML =
  `
    <h3 class="is-size-4 has-text-weight-semibold">Experience</h3>
    <hr class="mt-2 mb-2" />
  ` + experienceArray.map(renderEntry).join("");

// All editable site content lives here — separate from markup and rendering logic.

const profile = {
  name: "Visveshwaran Muthu Venakatesh",
  handle: "visveshwaran",
  links: {
    linkedin: "https://www.linkedin.com/in/visveshwaran-muthu-venkatesh-3b34183ba",
    github: "https://github.com/wyzer-coder",
    email: "visveshwaranm8@gmail.com",
  },
  githubUsername: "wyzer-coder",
};

const focusAreas = [
  {
    title: "Cybersecurity",
    description:
      "Learning networking, Linux, ethical hacking concepts, web security, penetration testing and digital forensics.",
    icon: "shield",
  },
  {
    title: "Programming",
    description: "Strengthening Python, C and C++ fundamentals and problem-solving skills.",
    icon: "code",
  },
  {
    title: "Web Development",
    description: "Building websites and learning frontend, backend, APIs and databases.",
    icon: "globe",
  },
  {
    title: "Software & Apps",
    description: "Exploring application development and practical software projects.",
    icon: "layers",
  },
  {
    title: "Linux & Systems",
    description: "Learning Linux, system fundamentals and networking.",
    icon: "terminal",
  },
  {
    title: "AI & Emerging Tech",
    description:
      "Experimenting with AI-assisted development and understanding how AI can improve development workflows.",
    icon: "sparkles",
  },
];

const skillCategories = [
  { category: "Programming", skills: ["Python", "C", "C++"] },
  { category: "Web Development", skills: ["HTML", "CSS", "JavaScript", "APIs", "Databases"] },
  { category: "Tools & Platforms", skills: ["Git", "GitHub", "Linux", "VS Code"] },
  {
    category: "Cybersecurity",
    skills: [
      "Networking fundamentals",
      "Linux",
      "Web security fundamentals",
      "Ethical hacking concepts",
      "Cybersecurity labs",
    ],
  },
  {
    category: "Other",
    skills: ["App Development", "AI-assisted development", "Fusion 360", "Tinkercad", "3D Modeling", "3D Printing"],
  },
];

// All entries below are placeholders — none of these projects have been built yet.
// Replace title/description/tech/links as real projects are completed.
const projects = [
  {
    id: "cybersecurity-project",
    title: "Cybersecurity Project (Placeholder)",
    description:
      "A beginner-friendly security lab or tool — planned but not yet built. Will replace this once a real project exists.",
    tech: ["Linux", "Networking"],
    category: "Cybersecurity",
    github: null,
    demo: null,
    isPlaceholder: true,
  },
  {
    id: "web-project",
    title: "Full-Stack Web Project (Placeholder)",
    description:
      "Frontend + backend + database + API, demonstrating end-to-end web development. Not yet built.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Web",
    github: null,
    demo: null,
    isPlaceholder: true,
  },
  {
    id: "python-project",
    title: "Python Project (Placeholder)",
    description: "A project focused on programming fundamentals and problem-solving in Python. Not yet built.",
    tech: ["Python"],
    category: "Python",
    github: null,
    demo: null,
    isPlaceholder: true,
  },
  {
    id: "app-project",
    title: "App Development Project (Placeholder)",
    description: "A mobile or desktop app project demonstrating applied software development. Not yet built.",
    tech: ["APIs", "Databases"],
    category: "Apps",
    github: null,
    demo: null,
    isPlaceholder: true,
  },
  {
    id: "3d-cad-project",
    title: "3D / CAD Project (Placeholder)",
    description: "A designed and 3D-printed physical project, showing the non-software side of the work here. Not yet built.",
    tech: ["Fusion 360", "Tinkercad"],
    category: "Other",
    github: null,
    demo: null,
    isPlaceholder: true,
  },
];

const projectFilters = [
  { label: "All", value: "All" },
  { label: "Cybersecurity", value: "Cybersecurity" },
  { label: "Web", value: "Web" },
  { label: "Python", value: "Python" },
  { label: "Apps", value: "Apps" },
  { label: "Other", value: "Other" },
];

const journeyStages = [
  {
    label: "Currently",
    title: "First-year CSE student",
    description: "Building programming foundations and exploring cybersecurity.",
  },
  {
    label: "Next",
    title: "Strengthening the fundamentals",
    description: "Python, C/C++, data structures, Linux and networking.",
  },
  {
    label: "Future",
    title: "Building and contributing",
    description:
      "Build cybersecurity projects, participate in hackathons, contribute to open source and pursue internships.",
  },
];

// Details unconfirmed — dates, role, team/project name and outcome need to be added
// before this is treated as final. Structure is ready for more entries as they happen.
const experienceEntries = [
  {
    title: "VentureX",
    organizer: "IIT Dhanbad",
    date: null,
    team: null,
    role: null,
    project: null,
    description:
      "Participated in VentureX at IIT Dhanbad. Event dates, team, role, project and outcome to be added once confirmed.",
    isPlaceholder: true,
  },
];

const creativeTechTools = ["Fusion 360", "Tinkercad", "3D Modeling", "STL Design", "3D Printing"];

// Gallery placeholders — replace with real project photos/renders as they exist.
const creativeTechGallery = [
  { title: "3D Model (Placeholder)" },
  { title: "3D Model (Placeholder)" },
  { title: "3D Model (Placeholder)" },
];

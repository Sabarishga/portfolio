import dashboardImage from "../assets/dashboard.webp";
import settingsImage from "../assets/settings.webp";
import kanbanImage from "../assets/kanban.webp";
import kanbanTaskImage from "../assets/kanban-task.webp";
import notesImage from "../assets/notes.webp";
import notesCreateImage from "../assets/notes-create.webp";

export const profile = {
  name: "Sabarish Ganesh Parthasarathy",
  shortName: "Sabarish",
  role: "MERN full stack developer",
  intro:
    "I build web apps from the interface down to the database. I came to code from 3D animation and VFX, so I care how a product looks and moves as well as how it works.",
  email: "gsabarish22@gmail.com",
  github: "https://github.com/Sabarishga",
  linkedin: "https://www.linkedin.com/in/sabarish-p-a762a8456",
  resume: "Sabarish_Ganesh_Parthasarathy_Resume.pdf",
};

export const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

// The 3D picture in the hero: the app's interface, API and database layers.
export const layerStack = {
  screenshot: dashboardImage,
  apiRoutes: [
    { method: "GET", path: "/api/news/headlines" },
    { method: "GET", path: "/api/auth/me" },
    { method: "PUT", path: "/api/preferences" },
    { method: "POST", path: "/api/notifications/test" },
    { method: "GET", path: "/api/notifications/summary" },
  ],
  dbModels: [
    { name: "User", fields: "topics, frequency, channels" },
    { name: "NewsArticle", fields: "title, source, category" },
    { name: "Notification", fields: "story, channel, time sent" },
    { name: "Category", fields: "the seven news topics" },
  ],
};

export const projects = [
  {
    title: "Real-Time News Alerts",
    image: {
      src: dashboardImage,
      width: 1086,
      height: 778,
      alt: "Dashboard showing 340 alerts sent, with filters by topic",
    },
    detailImage: {
      src: settingsImage,
      width: 322,
      height: 454,
      alt: "Alert settings: topics and how often to send",
    },
    description: [
      "Keeping up with the news means checking several sites. Here you pick your topics once, and new stories reach you by email or browser notification, as often as you choose.",
      "I built all of it: the React interface, the Express API, the MongoDB models, login and password reset, and the scheduled job that sends alerts.",
    ],
    tech: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "node-cron",
    ],
    links: [
      { label: "Open live app", url: "https://client-z1m9.vercel.app/" },
      { label: "Frontend code", url: "https://github.com/Sabarishga/client" },
      { label: "Backend code", url: "https://github.com/Sabarishga/BEnd" },
    ],
    note: "The server sleeps when nobody is using it, so headlines can take up to a minute to load on your first visit.",
    facts: [
      { value: "1 min", label: "between checks for alerts that are due" },
      {
        value: "15 min",
        label:
          "shared news cache, so the news service isn't called more than needed",
      },
      { value: "7", label: "topics to choose from" },
      { value: "0", label: "repeats: a story already sent to you is skipped" },
    ],
    stepsTitle: "How an alert reaches you",
    steps: [
      { title: "Wake", text: "A scheduled job runs every minute" },
      { title: "Check", text: "Finds users whose next alert is due" },
      { title: "Fetch", text: "Loads stories for their topics" },
      { title: "Filter", text: "Drops anything they were already sent" },
      {
        title: "Send",
        text: "Email, browser or both, then saves it to their history",
      },
    ],
  },
  {
    title: "Kanban Board",
    image: {
      src: kanbanImage,
      width: 1046,
      height: 680,
      alt: "Kanban board with To Do, In Progress and Done columns, each task marked Low, Medium or High priority",
    },
    detailImage: {
      src: kanbanTaskImage,
      width: 448,
      height: 428,
      alt: "Task details window with title, description and priority",
    },
    description: [
      "A board for planning work. Drag tasks between columns or reorder them, and drag whole columns to change their order. Columns can be added, renamed and deleted.",
      "Each task has a title, a description and a priority of Low, Medium or High. The board is saved in your browser, so it is still there when you come back.",
    ],
    tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "dnd-kit"],
    links: [
      { label: "Open live app", url: "https://kanbandeployment.netlify.app/" },
      { label: "View code", url: "https://github.com/Sabarishga/Kanban-Board" },
    ],
    note: "Screenshot shows sample tasks.",
  },
  {
    title: "Notes App",
    image: {
      src: notesImage,
      width: 1180,
      height: 720,
      alt: "Notes app showing note cards with tags, a pinned note, search and a tag filter",
    },
    detailImage: {
      src: notesCreateImage,
      width: 672,
      height: 421,
      alt: "Create a note window with title, text and tags",
    },
    description: [
      "A notebook for quick notes. Write a note with a title, text and tags, then find it again by searching or filtering by tag.",
      "Pin important notes to the top, archive old ones, and move notes to the trash, where they can be restored or deleted for good. All notes, Archive and Trash are separate pages, and notes are saved in your browser.",
    ],
    tech: ["React 19", "React Router", "Vite", "Tailwind CSS"],
    links: [
      { label: "Open live app", url: "https://noteappdeployment.netlify.app/" },
      { label: "View code", url: "https://github.com/Sabarishga/Note-App" },
    ],
    note: "Screenshot shows sample notes.",
  },
];

export const skills = [
  {
    group: "Frontend",
    items: [
      "React 19",
      "TypeScript",
      "React Router",
      "Tailwind CSS",
      "Drag and drop (dnd-kit)",
      "Axios",
      "Vite",
    ],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express",
      "JWT login",
      "Scheduled jobs",
      "Email delivery",
    ],
  },
  {
    group: "Database and tools",
    items: [
      "MongoDB Atlas",
      "Mongoose",
      "Git and GitHub",
      "Vercel",
      "Netlify",
      "Render",
    ],
  },
  {
    group: "Design and 3D",
    items: [
      "Graphic design",
      "3D animation",
      "Visual effects",
      "Visual communication",
    ],
  },
];

export const skillsNote =
  "Every web tool listed here is used in the projects above, so you can check each one in the code.";

export const about = {
  heading: "From 3D scenes to web apps",
  paragraphs: [
    "I trained in visual communication, 3D animation and VFX, then worked in graphic design, content operations, manufacturing and retail in Canada.",
    "In 2026 I completed a MERN full stack certification at IITM Pravartak. I'm now looking for an entry-level full stack or React developer role.",
  ],
  education: [
    {
      title: "MERN Full Stack certification",
      detail: "IIT Madras Pravartak, 2026",
    },
    {
      title: "PG diplomas in VFX and 3D Animation",
      detail: "Fanshawe College, Canada, 2020 and 2021",
    },
    {
      title: "B.Sc. Visual Communication",
      detail: "SRM Arts and Science College, Chennai, 2016",
    },
    {
      title: "Graphic Design and 3D Animation",
      detail: "Arena Animation, 2014 to 2016",
    },
  ],
};

export const contact = {
  heading: "Let's talk",
  text: "Hiring for a full stack or React role? Email me, or look through my code first.",
};

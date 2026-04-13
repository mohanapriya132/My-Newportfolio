// Default portfolio data — all editable via Admin Panel
export const defaultData = {
  // ── THEME ──────────────────────────────────────────────
  colors: {
    accent: "#7d5be7",
    navGradientFrom: "#bf03bf",
    navGradientTo: "#3d183d",
    background: "#000000",
    text: "#ffffff",
    cardBg: "#111111",
    cardBorder: "#575c66",
  },

  // ── NAVBAR ─────────────────────────────────────────────
  navbar: {
    brand: "Welcome My Portfolio",
    githubUrl: "https://github.com/mohanapriya132",
    links: ["About", "Skills", "Experience", "Projects", "Education", "Certificates"],
  },

  // ── ABOUT ──────────────────────────────────────────────
  about: {
    name: "Hi, I am Mohana Priya S",
    roles: ["Software Developer.", "Frontend Developer."],
    description:
      "Software Development Engineer –I with over 1+ year of professional experience in frontend and basic full-stack web development. Hands-on experience in building responsive and user-friendly web applications using React.js, JavaScript, HTML, CSS, and Tailwind CSS. Experienced in integrating REST APIs, fixing bugs, and improving UI functionality. Passionate about clean UI, reusable components, and continuous learning.",
    resumeUrl:
      "https://www.canva.com/design/DAF83t61jWs/oj977p8UKPFp2LI-CufjMg/edit",
    profileImage: "", // base64 or URL
  },

  // ── SKILLS ─────────────────────────────────────────────
  skills: {
    frontend: [
      { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" },
      { name: "React JS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Redux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
    ],
    backend: [
      { name: "Node JS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Express JS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
      { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
    ],
    others: [
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
      { name: "Postman", icon: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg" },
      { name: "Vercel", icon: "https://assets.vercel.com/image/upload/front/favicon/vercel/favicon.ico" },
    ],
  },

  // ── EXPERIENCE ─────────────────────────────────────────
  experience: [
    {
      id: 1,
      title: "Software Development Engineer – I",
      company: "Sapper Software Private Limited — Bangalore",
      period: "June 2025 – Present",
      summary:
        "Working as a Software Development Engineer – I with a strong focus on frontend development using React.js. Actively involved in building responsive and user-friendly web applications.",
      details:
        "• Developed and maintained reusable React components using Hooks (useState, useEffect).\n• Built responsive UI using HTML, CSS, JavaScript, and Tailwind CSS.\n• Integrated RESTful APIs and handled form submissions.\n• Fixed UI and functional bugs to improve application usability.\n• Used Git and GitHub for version control and team collaboration.",
    },
    {
      id: 2,
      title: "Frontend Developer (React.js)",
      company: "Errormakesclever (EMC) — Chennai",
      period: "April 2024 – June 2025",
      summary:
        "Worked as a Frontend Developer specializing in React.js, focusing on creating clean, scalable, and responsive user interfaces.",
      details:
        "• Revamped UI screens to enhance user experience and usability.\n• Developed reusable and modular React components.\n• Integrated REST APIs for dynamic data rendering.\n• Applied responsive design principles across devices.\n• Used ES6+ JavaScript features for clean and maintainable code.\n• Assisted junior developers and collaborated with designers using Tailwind CSS.",
    },
  ],

  // ── PROJECTS ───────────────────────────────────────────
  projects: [
    {
      id: 1,
      title: "Udemy Clone",
      image: "https://via.placeholder.com/280x200/111/7d5be7?text=Udemy+Clone",
      tags: ["HTML", "CSS"],
      description:
        "I developed a Udemy Clone that enables users to browse new Courses using React.js for the frontend. This project enhanced my development skills and experience in integrating APIs.",
      liveUrl: "https://mohanapriya132.github.io/udemy/",
      codeUrl: "https://github.com/mohanapriya132/udemy",
    },
    {
      id: 2,
      title: "Wemon-Accessories",
      image: "https://via.placeholder.com/280x200/111/7d5be7?text=Accessories",
      tags: ["HTML", "CSS"],
      description:
        "I developed a Women-Accessories site using Html and Css for the frontend. This project enhanced my full-stack development skills and experience in integrating APIs.",
      liveUrl: "https://mohanapriya132.github.io/Wemon-Accessories/",
      codeUrl: "https://github.com/mohanapriya132",
    },
    {
      id: 3,
      title: "Greenden",
      image: "https://via.placeholder.com/280x200/111/7d5be7?text=Greenden",
      tags: ["HTML", "CSS", "JavaScript"],
      description:
        "I developed Greenden that enables users to discover new products using Html & CSS for the frontend. This project enhanced my development skills.",
      liveUrl: "https://mohanapriya132.github.io/demo/",
      codeUrl: "https://github.com/mohanapriya132",
    },
  ],

  // ── EDUCATION ──────────────────────────────────────────
  education: [
    {
      id: 1,
      institution: "Bishop Heber College",
      degree: "M.Sc Mathematics",
      period: "2017–2019",
      grade: "7.56 CGPA",
      description:
        "Solid foundation in analytical and logical thinking which shaped my approach to software development.",
    },
    {
      id: 2,
      institution: "KSR Arts and Science College",
      degree: "B.Sc Mathematics",
      period: "2014–2017",
      grade: "7.56 CGPA",
      description:
        "Developed a strong mathematical foundation and analytical skills.",
    },
    {
      id: 3,
      institution: "Vivekananda Hr Secondary School",
      degree: "Higher Secondary",
      period: "2013–2014",
      grade: "8.56 CGPA",
      description: "Excelled in Mathematics and Science subjects.",
    },
  ],

  // ── CERTIFICATES ───────────────────────────────────────
  certificates: [
    {
      id: 1,
      title: "JavaScript Certification",
      issuer: "Errormakesclever",
      image: "https://via.placeholder.com/250x200/111/7d5be7?text=JS+Cert",
    },
    {
      id: 2,
      title: "MERN Stack Certification",
      issuer: "Errormakesclever",
      image: "https://via.placeholder.com/250x200/111/7d5be7?text=MERN+Cert",
    },
    {
      id: 3,
      title: "Full Stack Development",
      issuer: "Vetri IT Systems",
      image: "https://via.placeholder.com/250x200/111/7d5be7?text=FullStack",
    },
  ],

  // ── CONTACT / FOOTER ───────────────────────────────────
  contact: {
    email: "smohanapriya132@gmail.com",
    phone: "",
    linkedin: "https://www.linkedin.com/public-profile/settings?trk=d_flagship3_profile_self_view_public_profile",
    instagram: "#",
    github: "https://github.com/mohanapriya132",
  },

  footer: {
    name: "Mohana Priya",
  },
};

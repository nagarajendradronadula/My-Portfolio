import ProjectCard from "./ProjectCard.jsx";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const projectData = [
  {
    title: "HuskerTennis — Club Management Platform",
    main: "Complete tennis club management system with player profiles, live leaderboard rankings, automated match reminders via Nodemailer, and RESTful APIs — deployed to client production.",
    gitHubLink: "https://github.com/nagarajendradronadula",
    emoji: "🎾",
    tags: ["React.js", "Node.js", "MongoDB", "Nodemailer"],
  },
  {
    title: "MeshVista — AI 3D Model Marketplace",
    main: "AI-powered marketplace integrating Microsoft's Trellis.2 on GCP to convert 2D images into downloadable 3D models, with subscription gates, creator pricing, and in-browser 3D preview.",
    gitHubLink: "https://github.com/nagarajendradronadula",
    emoji: "🧊",
    tags: ["React.js", "Node.js", "GCP", "Trellis.2"],
  },
  {
    title: "Intelina — AI Voice Agent",
    main: "AI-powered voice agent using NVIDIA PersonaPlex on GCP with RAG for custom business context, MCP for tool orchestration, and Twilio telephony for natural phone conversations.",
    gitHubLink: "https://github.com/nagarajendradronadula",
    emoji: "🤖",
    tags: ["Python", "FastAPI", "GCP", "Twilio"],
  },
  {
    title: "WanderLust — Airbnb Clone",
    main: "Full-stack Airbnb clone with authentication via Passport, RESTful routing, image uploads, and review system — built with Node.js, Express.js and MongoDB.",
    gitHubLink: "https://github.com/nagarajendradronadula/MajorProject.git",
    liveLink: "http://majorproject-bv6r.onrender.com/",
    emoji: "🏠",
    tags: ["Node.js", "Express.js", "MongoDB"],
  },
  {
    title: "Chat With Gemini",
    main: "AI chat application using Node.js, Express.js, MongoDB and Google Gemini API with a customized conversational interface for real-time AI responses.",
    gitHubLink: "https://github.com/nagarajendradronadula/MyGithub-Repo/tree/5cbadbb85c561866b45ee2eb3144018690a0101c/Projects/chatWithAI",
    emoji: "💬",
    tags: ["Node.js", "Gemini API", "MongoDB"],
  },
  {
    title: "Enhanced Search",
    main: "Multi-source search engine aggregating YouTube, News, and Google Scholar results into a unified interface built with Node.js and Express.js.",
    gitHubLink: "https://github.com/nagarajendradronadula/MyGithub-Repo/tree/5cbadbb85c561866b45ee2eb3144018690a0101c/Projects/enhanced-search",
    emoji: "🔍",
    tags: ["Node.js", "Express.js", "APIs"],
  },
];

const Projects = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="projects" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="accent-line" />
          <p className="section-subtitle">Things I&apos;ve built</p>
        </motion.div>

        <div className="projects-grid">
          {projectData.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
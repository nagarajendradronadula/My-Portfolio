/* eslint-disable react/prop-types */
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const ProjectCard = ({ title, main, gitHubLink, liveLink, emoji, tags, index, inView }) => {
  return (
    <motion.div
      className="project-card"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -6 }}
    >
      <div className="project-card-banner">{emoji}</div>

      <div className="project-card-body">
        <h3>{title}</h3>
        <p>{main}</p>

        {tags && (
          <div className="project-tags">
            {tags.map((tag) => (
              <span key={tag} className="project-tag">{tag}</span>
            ))}
          </div>
        )}

        <div className="project-card-actions">
          {liveLink && (
            <button
              className="project-btn project-btn-primary"
              onClick={() => window.open(liveLink, "_blank")}
            >
              <FaExternalLinkAlt size={12} /> Demo
            </button>
          )}
          <button
            className="project-btn project-btn-secondary"
            onClick={() => window.open(gitHubLink, "_blank")}
          >
            <FaGithub size={14} /> Code
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
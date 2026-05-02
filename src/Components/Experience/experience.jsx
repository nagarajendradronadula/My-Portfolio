import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaBriefcase } from "react-icons/fa";

const experiences = [
  {
    role: "Junior Software Developer",
    company: "BREWCODE Technologies",
    period: "July 2025 – Present",
    points: [
      "Build and maintain client-facing and internal production web applications across the full MERN stack (React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB).",
      "Engineered an AI-powered voice agent (Intelina) using NVIDIA PersonaPlex on GCP, integrating RAG for custom business context, MCP for tool orchestration, and Twilio telephony.",
      "Built a custom Python (FastAPI) webhook to mediate real-time bidirectional audio between Twilio and GCP-hosted PersonaPlex, handling call routing, session state, and response relay.",
      "Contributed to an internal real-time video calling product implementing WebRTC with STUN servers.",
      "Developed automated email pipelines and Express.js middleware for the HuskerTennis client project.",
      "Participate in code reviews, debugging sessions, and technical discussions with senior engineers.",
    ],
  },
];

const Experience = () => {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <section id="experience" ref={ref}>
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0}
        >
          <h2 className="section-heading">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="accent-line" />
          <p className="section-subtitle">Where I&apos;ve been building things</p>
        </motion.div>

        <div className="exp-timeline">
          {experiences.map((exp, idx) => (
            <motion.div
              className="exp-card glass-card"
              key={idx}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={idx + 1}
            >
              <div className="exp-card-header">
                <div className="exp-icon-wrap">
                  <FaBriefcase />
                </div>
                <div>
                  <h3 className="exp-role">{exp.role}</h3>
                  <p className="exp-company">{exp.company}</p>
                  <span className="exp-period">{exp.period}</span>
                </div>
              </div>

              <ul className="exp-points">
                {exp.points.map((point, pIdx) => (
                  <motion.li
                    key={pIdx}
                    variants={fadeUp}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    custom={idx + 1 + pIdx * 0.3}
                  >
                    {point}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
